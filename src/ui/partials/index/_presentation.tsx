import React, { useState, useEffect } from "react";

import {
  BottomButton,
  ContainerStyled,
  SectionButton,
  SectionContainer,
  SectionPictureContainer,
  SectionSubtitle,
  SectionTitle,
} from "./_presentation.styled";

const Presentation = () => {
  const [clearPicture, setClearPicture] = useState("");

  useEffect(() => {
    const newCleanPicture =
      Math.random() < 0.5
        ? "/img/home/housekeeper.png"
        : "/img/home/janitor.png";
    setClearPicture(newCleanPicture);
  }, []);

  return (
    <SectionContainer>
      <ContainerStyled>
        <SectionTitle>
          Encontre agora mesmo um(a) <em>diarista</em>
          <i className="twf-search" />
        </SectionTitle>
        <SectionSubtitle>
          São mais de 5.000 profissionais esperando por você
        </SectionSubtitle>
        <SectionButton
          href="/encontrar-diarista"
          mui={{ variant: "contained" }}
        >
          ENCONTRAR UM(A) DIARISTA
        </SectionButton>
        <SectionPictureContainer>
          <img src={clearPicture} alt="Diarista" />
        </SectionPictureContainer>
        <BottomButton><i className="twf-caret-down" /></BottomButton>
      </ContainerStyled>
    </SectionContainer>
  );
};

export default Presentation;
