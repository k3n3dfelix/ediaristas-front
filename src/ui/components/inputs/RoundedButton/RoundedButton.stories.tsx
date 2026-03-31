import React from "react";
import { ComponentMeta, ComponentStory } from "@storybook/react";
import RoundedButton from "./RoundedButton";

export default {
  title: "Inputs/RoundedButton",
  component: RoundedButton,
} as ComponentMeta<typeof RoundedButton>;

const template: ComponentStory<typeof RoundedButton> = (args) => (
  <RoundedButton {...args}> Click</RoundedButton>
);

export const MeuNovoBotao = template.bind({});
MeuNovoBotao.args = {
  children: "Clique aqui",
};

export const MeuNovoBotao2 = template.bind({});
MeuNovoBotao2.args = {
  children: "Clique la",
  variant: "contained",
};

// export const MeuBotao = () => <RoundedButton>Click</RoundedButton>;
// export const MeuBotaoCor = () => (
//   <RoundedButton variant="contained">Click</RoundedButton>
// );
