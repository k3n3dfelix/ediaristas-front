import {
  Container,
  IconButton,
  Link as LinkMui,
  LinkProps,
  List,
  ListItem,
  styled,
  Typography,
} from "@mui/material";
import { PropsWithChildren } from "react";
import Link from "UI/components/navigation/Link/Link";

export const FooterContainer = styled("footer")`
  background-color: ${({ theme }) => theme.palette.primary.main};
  color: ${({ theme }) => theme.palette.primary.contrastText};
  padding: ${({ theme }) => theme.spacing(4, 0)};
  margin-top: auto;
`;

export const FooterGrid = styled(Container)`
  display: flex;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(2)};
  flex-wrap: wrap;
`;
export const FooterTitle = styled((props: PropsWithChildren) => (
  <Typography variant="body2" component={"h2"} {...props} />
))`
  font-weight: bold;
`;

export const FooterListItem = styled((props: PropsWithChildren) => (
  <ListItem disableGutters {...props} />
))``;

export const SocialContainer = styled("div")`
  display: flex;
  flex-direction: column;

  ${({ theme }) => theme.breakpoints.down("md")} {
    width: 100%;
    flex-direction: row-reverse;
    justify-content: space-between;
  }

  ${({ theme }) => theme.breakpoints.down(726)} {
    flex-direction: column;
  }
`;

export const AppList = styled("ul")`
  display: flex;
  gap: ${({ theme }) => theme.spacing()};
  list-style-type: none;
  padding: 0;
  margin: ${({ theme }) => theme.spacing(2, 0, 0)};

  img {
    width: 112px;
  }
`;
export const FooterSocialList = styled(List)`
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: ${({ theme }) => theme.spacing()};
`;

export const SocialButton = styled((props: LinkProps<typeof IconButton>) => (
  <LinkMui
    component={IconButton}
    target={"_blank"}
    rel={"noopener noreferrer"}
    {...props}
  />
))`
  background-color: ${({ theme }) => theme.palette.primary.dark};
  i {
    color: ${({ theme }) => theme.palette.primary.contrastText};
  }
`;
