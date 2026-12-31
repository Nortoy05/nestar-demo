import React, { useState } from "react";
import { NextPage } from "next";
import { useQuery } from "@apollo/client";
import { Box, Button, Pagination, Stack, Typography } from "@mui/material";
import PropertyCard from "../../libs/components/property/PropertyCard";
import withLayoutBasic from "../../libs/components/layout/LayoutBasic";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import Filter from "@/libs/components/property/Filter";
import { GET_PROPERTIES } from "../../apollo/user/query";
import {
  GetPropertiesData,
  GetPropertiesVariables,
} from "../../libs/types/property";

const LIMIT = 6;

const PropertyList: NextPage = () => {
  const [page, setPage] = useState<number>(1);

  const { data, previousData, loading, error } = useQuery<
    GetPropertiesData,
    GetPropertiesVariables
  >(GET_PROPERTIES, {
    variables: {
      input: {
        page,
        limit: LIMIT,
        sort: "createdAt",
        direction: "DESC",
        search: {},
      },
    },
  });
  // Keeps the current cards on screen while the next page is loading
  const result = (data ?? previousData)?.getProperties;
  const properties = result?.list ?? [];
  const total = result?.metaCounter[0]?.total ?? 0;

  const resultText = () => {
    if (error) return "Could not load properties, is the backend running?";
    if (loading && !result) return "Loading...";
    return `Total ${total} ${total === 1 ? "property" : "properties"} available`;
  };

  return (
    <div id={"property-list-page"} style={{ position: "relative" }}>
      <Stack className={"container"}>
        <Box className={"right"}>
          <span>Sort by</span>
          <div>
            <Button endIcon={<KeyboardArrowDownRoundedIcon />}>New</Button>
          </div>
        </Box>
        <Stack className={"property-page"}>
          <Stack className={"filter-config"}>
            <Filter />
          </Stack>
          <Stack className={"main-config"} mb={"76px"}>
            <Stack className={"list-config"}>
              {properties.map((property) => {
                return <PropertyCard key={property._id} property={property} />;
              })}
            </Stack>
            <Stack className={"pagination-config"}>
              <Stack className="pagination-box">
                <Pagination
                  page={page}
                  count={Math.max(1, Math.ceil(total / LIMIT))}
                  onChange={(e, value) => setPage(value)}
                  shape="circular"
                  color="primary"
                />
              </Stack>
              <Stack className="total-result">
                <Typography>{resultText()}</Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </div>
  );
};

export default withLayoutBasic(PropertyList);
