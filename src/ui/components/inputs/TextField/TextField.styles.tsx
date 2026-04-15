import { styled } from "@mui/material/styles";
import { TextField, TextFieldProps as TextFieldMaterial } from "@mui/material";
// import { TextFieldProps } from './TextField';

export const TexFieldStyled = styled(TextField)<TextFieldMaterial>`
  .MuiInputBase-root {
    background-color: ${({ theme }) => theme.palette.grey[50]};
  }

  .MuiOutlinedInput-notchedOutline {
    border-color: ${({ theme }) => theme.palette.grey[100]};
  }
`;
