export type BaseSip = {
    id: number;
    username: string;
}

export interface BaseDetailSip extends BaseSip {
    password: string;
}