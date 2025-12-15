interface ICategory {
    name: string;
    description: string;
    createdBy: string;
}
interface ICategoryWithDates extends ICategory {
    id: string;
    createdAt: string;
    updatedAt: string;
}

declare enum RiskStatusEnum {
    RESOLVED = "RESOLVED",
    UNRESOLVED = "UNRESOLVED"
}
interface IRisk {
    name: string;
    description: string;
    categoryId: string | null;
    status: RiskStatusEnum;
    createdBy: string;
}
interface IRiskWithDates extends IRisk {
    id: string;
    createdAt: string;
    updatedAt: string;
}
interface IRiskPopulated extends Omit<IRiskWithDates, "categoryId"> {
    category: ICategoryWithDates;
}

export { type ICategory, type ICategoryWithDates, type IRisk, type IRiskPopulated, type IRiskWithDates, RiskStatusEnum };
