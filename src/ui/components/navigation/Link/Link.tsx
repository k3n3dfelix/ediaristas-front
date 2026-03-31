import { PropsWithChildren } from "react";
import NextLink, { LinkProps as NextLinkProps } from "next/link";
import Router from "next/router";
import {
  Link as MuiLink,
  LinkProps as MuiLinkProps,
  ButtonProps,
} from "@mui/material";

export interface LinkProps {
  href: string;
  children: React.ReactNode;
  mui?: MuiLinkProps | ButtonProps;
  next?: NextLinkProps;
  Component?: React.ElementType;
}

const Link: React.FC<PropsWithChildren<LinkProps>> = ({
  children,
  href,
  next,
  mui,
  Component = MuiLink,
  ...props
}) => {
  const isNextEnv = Boolean(Router.router);

  return isNextEnv ? (
    <NextLink href={href} passHref {...next}>
      <Component {...props} {...mui}>
        {children}
      </Component>
    </NextLink>
  ) : (
    <Component href={href} {...props} {...mui}>
      {children}
    </Component>
  );
};

export default Link;
