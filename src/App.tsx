import {
  Admin,
  Resource,
  ListGuesser,
  EditGuesser,
  ShowGuesser,
} from "react-admin";
import {
  PositionList,
  PositionEdit,
  PositionCreate,
  PositionShow
} from "./positions";
import { Layout } from "./Layout";
import { dataProvider } from "./dataProvider";
import { authProvider } from "./authProvider";

export const App = () => (
  <Admin 
  layout={Layout} 
  dataProvider={dataProvider} 
  authProvider={authProvider}
  >
    <Resource
      name="users"
      list={ListGuesser}
      edit={EditGuesser}
      show={ShowGuesser}
    />
    <Resource
      name="positions"
      list={PositionList}
      edit={PositionEdit}
      create={PositionCreate}
      show={PositionShow}
    />
  </Admin>
);
