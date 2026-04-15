import { Button, Container, Typography, CircularProgress } from "@mui/material";
import React, { PropsWithChildren } from "react";
import PageTitle from "UI/components/data-display/PageTitle/PageTitle";
import SafeEnvironment from "UI/components/feedback/SafeEnviroment/SafeEnvironment";

import {
  FormElementContainer,
  ProfissionaisContainer,
  ProfissionaisPapper,
} from "./_verificar-profissionais.styled";
import TextFieldMask from "UI/components/inputs/TextFieldMask/TextFieldMask";
import UserInformation from "UI/components/data-display/UserInformation/UserInformation";
import useVerificarProfissionais from "data/hooks/pages/useVerificarProfissionais.page";

const VerificarProfissionais: React.FC<PropsWithChildren> = () => {
  const {
    cep,
    setCep,
    cepValido,
    error,
    diaristas,
    buscaFeita,
    carregando,
    diaristasRestantes,
    buscarProfissionais,
  } = useVerificarProfissionais();

  return (
    <>
      <SafeEnvironment />
      <PageTitle
        title="Conheça os profissionais"
        subtitle="Preencha seu endereço para encontrar os diaristas da sua região."
      />
      <Container sx={{ mb: 10, width: "100%" }}>
        <FormElementContainer>
          <TextFieldMask
            mask="99.999-999"
            label="Digite seu CEP"
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            fullWidth
          />
          {error && <Typography color="error">{error}</Typography>}
          <Button
            variant="contained"
            color="secondary"
            fullWidth
            sx={{ width: "220px" }}
            disabled={!cepValido || carregando}
            onClick={() => buscarProfissionais(cep)}
          >
            {carregando ? <CircularProgress /> : "Buscar"}
          </Button>
          {buscaFeita && diaristas.length > 0 ? (
            <ProfissionaisPapper>
              <ProfissionaisContainer>
                {diaristas.map((diarista, index) => {
                  return (
                    <UserInformation
                      key={index}
                      name={diarista.nome_completo}
                      picture={diarista.foto_usuario ?? ""}
                      rating={diarista.reputacao ?? 0}
                      description={diarista.cidade}
                    />
                  );
                })}
              </ProfissionaisContainer>
              <Container sx={{ textAlign: "center" }}>
                {diaristasRestantes > 0 && (
                  <Typography
                    variant="body2"
                    color="textSecondary"
                    sx={{ mt: 5 }}
                  >
                    ...e mais {diaristasRestantes}
                    {diaristasRestantes > 1
                      ? " profissionais atendem "
                      : " profissional atende "}
                    .
                  </Typography>
                )}
                <Button variant="contained" color="secondary" sx={{ mt: 5 }}>
                  Contratar um profissional
                </Button>
              </Container>
            </ProfissionaisPapper>
          ) : (
            <Typography align="center" color="textPrimary">
              Ainda não temos nenhum(a) diarista disponíveis em sua região.
            </Typography>
          )}
        </FormElementContainer>
      </Container>
    </>
  );
};

export default VerificarProfissionais;
