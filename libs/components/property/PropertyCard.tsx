import React from "react";
import Link from "next/link";
import { Stack, Typography, Box } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { API_URL, topPropertyRank } from "../../config";
import { Property } from "../../types/property";

const PropertyCard = ({ property }: { property: Property }) => {
  const detailLink = {
    pathname: "/property/detail",
    query: { id: property._id },
  };
  const imagePath = property.propertyImages[0]
    ? `${API_URL}/${property.propertyImages[0]}`
    : "/img/banner/header1.svg";

  return (
    <Stack className={"card-config"}>
      <Stack className={"top"}>
        <Link href={detailLink}>
          <img src={imagePath} alt="" />
        </Link>
        {property.propertyRank >= topPropertyRank && (
          <Box className={"top-badge"}>
            <img src="/img/icons/electricity.svg" alt="" />
            <span>TOP</span>
          </Box>
        )}
        <Box className={"price-box"}>
          <Typography>${property.propertyPrice.toLocaleString("en-US")}</Typography>
        </Box>
      </Stack>
      <Stack className={"bottom"}>
        <Stack className={"name-address"}>
          <Stack className={"name"}>
            <Link href={detailLink}>
              <Typography>{property.propertyTitle}</Typography>
            </Link>
          </Stack>
          <Stack className={"address"}>
            <Typography>
              {property.propertyLocation}, {property.propertyAddress}
            </Typography>
          </Stack>
        </Stack>
        <Stack className={"options"}>
          <Stack className={"option"}>
            <img src="/img/icons/bed.svg" alt="" />
            <Typography>{property.propertyBeds} bed</Typography>
          </Stack>
          <Stack className={"option"}>
            <img src="/img/icons/room.svg" alt="" />{" "}
            <Typography>{property.propertyRooms} room</Typography>
          </Stack>
          <Stack className="option">
            <img src="/img/icons/expand.svg" alt="" />{" "}
            <Typography>{property.propertySquare} m2</Typography>
          </Stack>
        </Stack>
        <Stack className="divider"></Stack>
        <Stack className="type-buttons">
          <Stack className="type">
            <Typography
              className={property.propertyRent ? "" : "disabled-type"}
              sx={{ fontWeight: 500, fontSize: "13px" }}
            >
              Rent
            </Typography>
            <Typography
              className={property.propertyBarter ? "" : "disabled-type"}
              sx={{ fontWeight: 500, fontSize: "13px" }}
            >
              Barter
            </Typography>
          </Stack>
          <Stack className="buttons">
            <IconButton color={"default"}>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className="view-cnt">{property.propertyViews}</Typography>
            <IconButton color={"default"}>
              <FavoriteIcon color="primary" />
            </IconButton>
            <Typography className="view-cnt">{property.propertyLikes}</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;
