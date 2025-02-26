export interface ILoginCredentials {
    email: string;
    password: string;
}

export interface IUserDB {
    uid?: string;
    IdUsuario: number;
    NombreCompleto?: string;
    ApellidoPaterno: string;
    ApellidoMaterno: string;
    PrimerNombre: string;
    SegundoNombre?: string;
    NumeroDocumento: string;
    Telefono: string;
    Genero:  string;
    Departamento: string;
    Direccion: string;
    FechaCumpleaños: string;
    Distrito: string;
    Provincia: string;
    TipoDocumento: string;
    Email: string;
    password?: string;
}

export interface IUserGoogle{
    uid: string,
    displayName: string | null,
    email:string | null,
    emailVerified: boolean
}

export interface IUserRegistration {
    Nombre: string;
    Apellido: string;
    email: string;
    password?: string;
    Genero?: string;
    FechaCumpleanio?: string;
    DocIdentidad: string;
    Direccion1?: string;
    Distrito1?: string;
    TelefonoGeneral: string;
}

export enum IDistrictType {
    district1 = "160101", // IQUITOS
    district2 = "160112", // BELEN
    district3 = "160108", // PUNCHANA
    district4 = "160113"  // SAN JUAN
}

export enum IDocumentType {
    dni = 'DNI',
    ruc = 'RUC',
}

export enum IGenderType {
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

