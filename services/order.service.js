import { getConnection, sql } from "../database/connection.js"

// Función para procesar las bonificaciones
const procesarBonificaciones = async (pool, IdCp) => {
    try {
        console.log('Iniciando proceso de bonificaciones para IdCp:', IdCp);
        
        // Primero verificamos los items del pedido
        const verifyRequest = pool.request();
        verifyRequest.input('IDCp', sql.TYPES.Int, IdCp);
        const verifyResult = await verifyRequest.query(`
            SELECT *
            FROM vw_ProductosPorOrden 
            WHERE IDCp = @IDCp
        `);
        
        console.log('Items encontrados en vw_ProductosPorOrden:', verifyResult.recordset);

        if (verifyResult.recordset.length === 0) {
            console.warn('No se encontraron items para procesar bonificaciones en el pedido:', IdCp);
            return [{
                TipoMensaje: 'Error',
                Mensaje: 'No se encontraron items para procesar bonificaciones'
            }];
        }

        console.log(`Procesando ${verifyResult.recordset.length} items para bonificaciones...`);

        // Ejecutamos el procedimiento de bonificaciones
        const bonusRequest = pool.request();
        bonusRequest.input('IDCp', sql.TYPES.Int, IdCp);
        bonusRequest.queryTimeout = 11000; // 11 segundos de timeout

        console.log('Ejecutando procedimiento de bonificaciones...');
        const bonusResult = await bonusRequest.execute('ECOMMERCE_GestionarBonificacionPedido');
        console.log('Resultado de bonificaciones:', bonusResult.recordset);

        if (!bonusResult.recordset || bonusResult.recordset.length === 0) {
            console.log('No se encontraron bonificaciones aplicables');
            return [{
                TipoMensaje: 'SinBonificacion',
                Mensaje: 'No hay productos con bonificación en el pedido.'
            }];
        }

        return bonusResult.recordset;
    } catch (error) {
        console.error('Error al procesar bonificaciones:', error);
        if (error.code === 'ETIMEOUT') {
            return [{
                TipoMensaje: 'Error',
                Mensaje: 'El proceso de bonificaciones tomó demasiado tiempo. Por favor, verifique las bonificaciones manualmente.'
            }];
        }
        return [{
            TipoMensaje: 'Error',
            Mensaje: 'Error al procesar las bonificaciones: ' + error.message
        }];
    }
};

// Función principal para crear el pedido
export const createOrderService = async (data) => {
    let pool;
    try {
        console.log('Iniciando creación de pedido con datos:', {
            IdPersona: data.IdPersona,
            IdDireccionEntrega: data.IdDireccionEntrega,
            TotalVenta: data.TotalVenta,
            CantidadItems: data.items?.length || 0
        });

        pool = await getConnection();
        console.log('Conexión a la base de datos establecida');

        const request = pool.request();
        const params = [
            { name: 'IdPersona', type: sql.TYPES.Int, value: data.IdPersona },
            { name: 'IdDireccionEntrega', type: sql.TYPES.Int, value: data.IdDireccionEntrega },
            { name: 'TotalVenta', type: sql.TYPES.Decimal(18, 6), value: data.TotalVenta },
            { name: 'Peso', type: sql.TYPES.Decimal(18, 6), value: data.Peso },
            { name: 'TipoCp', type: sql.TYPES.Int, value: data.TipoCp },
            { name: 'EstadoAprobacion', type: sql.VarChar(20), value: data.EstadoAprobacion }
        ];

        params.forEach(param => {
            request.input(param.name, param.type, param.value);
        });

        console.log('Ejecutando procedimiento de creación de pedido...');
        const result = await request.execute('ECOMMERCE_InsertarPedido_Nuevo');
        console.log('Pedido creado:', result.recordset[0]);

        // Verifica si hay resultados
        if (!result.recordset || result.recordset.length === 0) {
            throw new Error('No se recibió un IdCp válido del procedimiento almacenado.');
        }

        const IdCp = result.recordset[0].IdCp;
        const IdCpInventario = result.recordset[0].IdCpInventario;

        // 2. Luego insertamos todos los items del pedido
        console.log('Insertando items del pedido...');

        // Insertar cada item en el pedido
        for (const item of data.items) {
            console.log(`Procesando item: ${item.Descripcion} (Cantidad: ${item.Cantidad})`);
            
            const itemRequest = pool.request();
            itemRequest.input('IdCp', sql.TYPES.Int, IdCp);
            itemRequest.input('IdCpInventario', sql.TYPES.Int, IdCpInventario);
            itemRequest.input('IdProducto', sql.TYPES.Int, item.IdProducto);
            itemRequest.input('IdUnidad', sql.TYPES.Int, item.IdUnidad);
            itemRequest.input('Peso', sql.TYPES.Decimal(18, 6), item.Peso);
            itemRequest.input('Descripcion', sql.TYPES.NVarChar, item.Descripcion);
            itemRequest.input('Cantidad', sql.TYPES.Int, item.Cantidad);
            itemRequest.input('Precio', sql.TYPES.Decimal(18, 6), item.Precio);
            itemRequest.input('Total', sql.TYPES.Decimal(18, 6), item.Total);

            await itemRequest.execute('ECOMMERCE_insertarItemPedido');
        }

        console.log('Items del pedido insertados correctamente');

        // 4. Procesar bonificaciones
        console.log('Iniciando proceso de bonificaciones...');
        const bonificaciones = await procesarBonificaciones(pool, IdCp);

        // Crear una respuesta estructurada
        const response = {
            pedido: result.recordset[0],
            bonificaciones: bonificaciones,
            mensaje: 'Pedido creado exitosamente'
        };

        console.log('Proceso de pedido completado exitosamente');
        return response;
    } catch (error) {
        console.error('Error al crear el pedido:', error);
        throw {
            type: 'SERVER_ERROR',
            message: 'Error al procesar el pedido: ' + error.message,
            status: 500,
            originalError: error,
            details: {
                IdPersona: data.IdPersona,
                IdDireccionEntrega: data.IdDireccionEntrega,
                CantidadItems: data.items?.length || 0
            }
        };
    } finally {
        if (pool) {
            try {
                await pool.close();
                console.log('Conexión a la base de datos cerrada correctamente');
            } catch (closeError) {
                console.error('Error al cerrar la conexión:', closeError);
            }
        }
    }
}; 