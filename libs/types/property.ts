export interface Member {
  _id: string;
  memberType: string;
  memberStatus: string;
  memberAuthType: string;
  memberPhone: string;
  memberNick: string;
  memberFullName: string | null;
  memberImage: string | null;
  memberAddress: string | null;
  memberDesc: string | null;
  memberProperties: number;
  memberArticles: number;
  memberFollowers: number;
  memberFollowings: number;
  memberPoints: number;
  memberLikes: number;
  memberViews: number;
  memberComments: number;
  memberRank: number;
  memberWarnings: number;
  memberBlocks: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Property {
  _id: string;
  propertyType: string;
  propertyStatus: string;
  propertyLocation: string;
  propertyAddress: string;
  propertyTitle: string;
  propertyPrice: number;
  propertySquare: number;
  propertyBeds: number;
  propertyRooms: number;
  propertyViews: number;
  propertyLikes: number;
  propertyComments: number;
  propertyRank: number;
  propertyImages: string[];
  propertyDesc: string | null;
  propertyBarter: boolean;
  propertyRent: boolean;
  memberId: string;
  soldAt: string | null;
  deletedAt: string | null;
  constructedAt: string | null;
  createdAt: string;
  updatedAt: string;
  memberData: Member | null;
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
