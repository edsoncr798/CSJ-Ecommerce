export interface ILoginCredentials {
    email: string;
    password: string;
}

export interface IUserDB {
    uid: string;
    IdUsuario: number;
    NombreCompleto?: string;
    ApellidoPaterno: string;
    ApellidoMaterno: string;
    PrimerNombre: string;
    SegundoNombre?: string;
    NumeroDocumento: string;
    Image: string | null;
    Telefono: string;
    Genero:  string;
    Departamento: string;
    Direccion: string;
    UbigeoDistrito: string;
    IdDireccion: number;
    FechaCumpleaños: string;
    Distrito: string;
    Provincia: string;
    TipoDocumento: string;
    Email: string;
    password?: string;
}

export interface IUserGoogle{
    uid: string;
    idToken: string;
    displayName: string | null;
    email:string | null;
    photoUrl: string | null;
    emailVerified: boolean;
}

export interface IUserRegistration {
    Nombre: string;
    Apellido: string;
    email: string;
    password?: string;
    idToken?: string;
    Genero?: string;
    FechaCumpleanio?: string;
    DocIdentidad: string;
    Direccion1?: string;
    Distrito1?: string;
    TelefonoGeneral: string;
}

export interface IRegisterRuc{
    Nombre:string;
    DocIdentidad: string;
    Direccion1: string;
    Distrito1: string;
    email: string;
    TelefonoGeneral: string;
}

export enum IDistrictType {
    district1 = "160101", // IQUITOS
    district2 = "160112", // BELEN
    district3 = "160108", // PUNCHANA
    district4 = "160113"  // SAN JUAN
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
    IDMarca: number;
    IDUnidadBase: number;
    IDUnidadReferencia: number;
    ImagenProducto: string;
    UnidadBase: string;
    UnidadReferencia: string;
    PrecioUnidadBase: number;
    PrecioUnidadRef: number;
    PrecioUnidadAntes: number;
    StockFisico: number;
    StockPorEntregar: number;
    TieneBonificacion: boolean;
    Peso: number;
    Proveedor: string;
    IdProveedor: number;
    IdCategoria: number;
}

export interface ICartProduct{
    id: number;
    image: string;
    name: string;
    price: number;
    stock: number;
    idUnidad: number;
    weight: number;
    quantity: number;
    status?: 'active' | 'processing' | 'completed' | 'failed';
    processingOrderId?: string | null;
}

export interface ICart {
    uid: string;
    products: ICartProduct[];
    totalPrice?: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface IWholeSalePrices {
    Id: number;
    Codigo: string;
    Nombre: string;
    Factor: number;
    IDUnidadBase: number;
    IdUnidadReferencia: number;
    UnidadBase: string;
    UnidadReferencia: string;
    PrecioPorUnidadBase: number;
    PrecioPorUnidadRef: number;
    ImagenProducto?: string;
    Peso?: number;
    StockFisico: number;
    StockPorEntregar: number;
    StockPorRecibir: number;
    TieneBonificacion?: boolean;
    Proveedor?: string;
    IdProveedor?: number;
    IdCategoria?: number;
}
export interface IListAddress{
    Id: number;
    Descripcion: string;
    Distrito: string;
    Departamento: string;
    Provincia: string;
}

export interface IKashioData{
    order_id: number;
    reference: number;
    barcode_url: string;
    pdf_url: string;
    due_date: string;
    amount: number;
}

export interface IDebitCard{
    number: string;
    name: string;
    validity: string;
    cvv: string;
    isFlipped : boolean;
}

export enum EPaymentMethod {
    visa = 4411,
    kashio = 4429,
    cash = 4415
}
