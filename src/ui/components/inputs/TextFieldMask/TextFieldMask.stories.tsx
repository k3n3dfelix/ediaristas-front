import { ComponentMeta, ComponentStory } from "@storybook/react";

import TextFieldMask from "./TextFieldMask";

export default {
  title: "inputs/TextFieldMask",
  component: TextFieldMask,
} as ComponentMeta<typeof TextFieldMask>;

const Template: ComponentStory<typeof TextFieldMask> = (args) => (
  <TextFieldMask mask="99999-999" {...args} />
);

export const Default = Template.bind({});

Default.args = {};
