
export interface ILogin{
    email: string;
    password: string;
}


export interface IUser {
    uid: string;
    first_name: string;
    last_name: string;
    document_number: string;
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

export enum IGender {
  female = "Femenino",
  male = "Masculino",
}