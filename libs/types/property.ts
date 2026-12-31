export interface Property {
  _id: string;
  propertyType: string;
  propertyLocation: string;
  propertyAddress: string;
  propertyTitle: string;
  propertyPrice: number;
  propertySquare: number;
  propertyBeds: number;
  propertyRooms: number;
  propertyViews: number;
  propertyLikes: number;
  propertyRank: number;
  propertyImages: string[];
  propertyBarter: boolean;
  propertyRent: boolean;
}

export interface PropertiesInquiry {
  page: number;
  limit: number;
  sort?: string;
  direction?: "ASC" | "DESC";
  search: Record<string, unknown>;
}

export interface GetPropertiesData {
  getProperties: {
    list: Property[];
    metaCounter: { total: number }[];
  };
}

export interface GetPropertiesVariables {
  input: PropertiesInquiry;
}
