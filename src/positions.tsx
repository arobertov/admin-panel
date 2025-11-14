import {
  List,
  Datagrid,
  TextField,
  Edit,
  SimpleForm,
  TextInput,
  Create,
  Show,
  SimpleShowLayout
} from "react-admin";

// LIST
export const PositionList = () => (
  <List>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="positionName" />
      <TextField source="description" />
    </Datagrid>
  </List>
);

// EDIT
export const PositionEdit = () => (
  <Edit>
    <SimpleForm>
      <TextInput source="positionName" />
      <TextInput source="description" multiline />
    </SimpleForm>
  </Edit>
);

// CREATE
export const PositionCreate = () => (
  <Create>
    <SimpleForm>
      <TextInput source="positionName" />
      <TextInput source="description" multiline />
    </SimpleForm>
  </Create>
);

// SHOW
export const PositionShow = () => (
  <Show>
    <SimpleShowLayout>
      <TextField source="id" />
      <TextField source="positionName" />
      <TextField source="description" />
    </SimpleShowLayout>
  </Show>
);
