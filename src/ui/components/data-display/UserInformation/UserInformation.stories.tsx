import { ComponentMeta, ComponentStory } from "@storybook/react";

import UserInformation from "./UserInformation";

export default {
  title: "data-display/UserInformation",
  component: UserInformation,
} as ComponentMeta<typeof UserInformation>;

const Template: ComponentStory<typeof UserInformation> = (args) => (
  <UserInformation {...args} />
);

export const Default = Template.bind({});

Default.args = {
  name: "Kened Felix",
  picture: "https://randomuser.me/api/portraits/men/75.jpg",
  rating: 3,
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
};