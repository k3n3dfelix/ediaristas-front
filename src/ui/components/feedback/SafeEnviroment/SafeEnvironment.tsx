import React from "react";
import { SafeEnvironmentContainer } from "./SafeEnviroment.styles";
import { Container } from "@mui/material";

const SafeEnvironment = () => {
  return (
    <SafeEnvironmentContainer>
      <Container>
        Ambiente 100% Seguro <i className="twf-lock"></i>
      </Container>
    </SafeEnvironmentContainer>
  );
};

export default SafeEnvironment;
