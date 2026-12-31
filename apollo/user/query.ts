import { gql, TypedDocumentNode } from "@apollo/client";
import {
  GetPropertiesData,
  GetPropertiesVariables,
} from "../../libs/types/property";

/** PROPERTY **/

export const GET_PROPERTIES: TypedDocumentNode<
  GetPropertiesData,
  GetPropertiesVariables
> = gql`
  query GetProperties($input: PropertiesInquiry!) {
    getProperties(input: $input) {
      list {
        _id
        propertyType
        propertyLocation
        propertyAddress
        propertyTitle
        propertyPrice
        propertySquare
        propertyBeds
        propertyRooms
        propertyViews
        propertyLikes
        propertyRank
        propertyImages
        propertyBarter
        propertyRent
      }
      metaCounter {
        total
      }
    }
  }
`;
