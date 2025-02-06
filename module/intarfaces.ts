export interface ILogin {
    email: string;
    password: string;
}


export interface IUser {
    uid: string;
    first_name: string;
    last_name: string;
    document_number: IDocument | string;
    phone_number: string;
    gender: IGender | string;
    birthday: string;
    address: string;
    district: IDistrict | string;
    email: string;
    password?: string;
    confirm_password?: string;
}

export enum IDistrict {
    district1 = "IQUITOS",
    district2 = "BELEN",
    district3 = "SAN JUAN",
    district4 = "PUNCHANA"
}

export enum IDocument {
    dni = 'DNI',
    ruc = 'RUC',
}

export enum IGender {
    female = "Femenino",
    male = "Masculino",
}

export interface IProduct {
    Id: number;
    Codigo: string;
    Nombre: string;
    Factor: number;
    IDUnidadBase: number;
    IDUnidadReferencia: number;
    ImagenProducto: string;
    UnidadBase: string;
    UnidadReferencia: string;
    PrecioUnidadBase: number;
    PrecioUnidadRef: number;
    StockFisico: number;
    StockPorEntregar: number;
    Peso: number;
    Proveedor: string;
    IdProveedor: number;
    IdCategoria: number
}

export interface ICart {
    uid: string;
    userId: string;
    productId:string;
    quantity: number;
}

