import { SystemProps } from "@mui/system";
import React, { PropsWithChildren } from "react";
// import {} from '@mui/material';
import {
  UserInformationContainer,
  UserName,
  UserDescription,
  AvatarStyled,
  RatingStyed,
} from "./UserInformation.styles";

export interface UserInformationProps {
  name: string;
  picture: string;
  rating: number;
  description?: string;
  isRating?: boolean;
  sx?: SystemProps;
}

const UserInformation: React.FC<PropsWithChildren<UserInformationProps>> = ({
  sx,
  picture,
  name,
  rating,
  description,
  isRating = false,
}) => {
  return (
    <UserInformationContainer sx={sx} isRating={isRating}>
      <AvatarStyled src={picture}>{name}</AvatarStyled>
      <RatingStyed value={rating} readOnly />
      <UserName>{name}</UserName>
      <UserDescription>{description}</UserDescription>
    </UserInformationContainer>
  );
};

export default UserInformation;
