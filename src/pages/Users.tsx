import {
  List, Datagrid, TextField, EmailField, DateField,
  EditButton, DeleteButton, SearchInput, SelectInput, FilterButton, TopToolbar, CreateButton
} from "react-admin";
import { Typography, Box } from "@mui/material";

const userFilters = [
  <SearchInput source="name@ilike" alwaysOn />,
  <SelectInput source="role" choices={[
    { id: "admin",  name: "Admin"  },
    { id: "employer",   name: "Employer"   },
    { id: "applicant",   name: "Applicant"   },
  ]} />,
];

const UserListActions = () => (
  <TopToolbar sx={{ alignItems: "center", gap: 1 }}>
    <FilterButton />
    <CreateButton variant="contained" />
  </TopToolbar>
);

const UserList = () => (
  <Box sx={{ padding: "20px" }}>
    <Typography variant="h5" fontWeight={500} mb={2}>Users</Typography>
    <List
      filters={userFilters}
      actions={<UserListActions />}
      sx={{ "& .RaList-content": { boxShadow: "none", border: "0.5px solid", borderColor: "divider", borderRadius: 2 } }}
    >
      <Datagrid rowClick={false} bulkActionButtons={false}>
        <TextField  source="id" />
        <EmailField source="email"/>
        <TextField  source="role"/>
        <TextField  source="is_banned"/>
        <DateField  source="created_at"/>
        <EditButton   />
        <DeleteButton />
      </Datagrid>
    </List>
  </Box>
);

export default UserList;