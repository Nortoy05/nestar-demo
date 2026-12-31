import React from "react";
import Link from "next/link";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { API_URL, topPropertyRank } from "../../config";
import { Property } from "../../types/property";

const PropertyCard = ({ property }: { property: Property }) => {
  const [image] = property.propertyImages;
  const imagePath = image ? `${API_URL}/${image}` : "/img/banner/header1.svg";
  const detailLink = `/property/detail?id=${property._id}`;

  const options = [
    { icon: "bed", text: `${property.propertyBeds} bed` },
    { icon: "room", text: `${property.propertyRooms} room` },
    { icon: "expand", text: `${property.propertySquare} m2` },
  ];
  const dealTypes = [
    { name: "Rent", available: property.propertyRent },
    { name: "Barter", available: property.propertyBarter },
  ];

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
          {options.map(({ icon, text }) => (
            <Stack className={"option"} key={icon}>
              <img src={`/img/icons/${icon}.svg`} alt="" />
              <Typography>{text}</Typography>
            </Stack>
          ))}
        </Stack>
        <Stack className={"divider"} />

        <Stack className={"type-buttons"}>
          <Stack className={"type"}>
            {dealTypes.map(({ name, available }) => (
              <Typography
                key={name}
                className={available ? "" : "disabled-type"}
                sx={{ fontWeight: 500, fontSize: "13px" }}
              >
                {name}
              </Typography>
            ))}
          </Stack>
          <Stack className={"buttons"}>
            <IconButton>
              <RemoveRedEyeIcon />
            </IconButton>
            <Typography className={"view-cnt"}>{property.propertyViews}</Typography>
            <IconButton>
              <FavoriteIcon color="primary" />
            </IconButton>
            <Typography className={"view-cnt"}>{property.propertyLikes}</Typography>
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
};

export default PropertyCard;
