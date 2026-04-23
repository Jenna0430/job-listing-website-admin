import {
  List, Datagrid, TextField, UrlField,
  EditButton, DeleteButton, SearchInput, SelectInput,
  CreateButton, FilterButton, TopToolbar
} from "react-admin";
import { Typography, Box } from "@mui/material";

const companyFilters = [
  <SearchInput source="name@ilike" alwaysOn />,
    <SelectInput source="status" choices={[
    { id: "pending",  name: "Pending"  },
    { id: "verified", name: "Verified" },
    { id: "rejected", name: "Rejected" },
  ]} />
];

const CompanyListActions = () => (
  <TopToolbar sx={{ alignItems: "center", gap: 1 }}>
    <FilterButton />
    <CreateButton variant="contained" />
  </TopToolbar>
);

const CompanyList = () => (
  <Box sx={{ padding: "20px" }}>
    <Typography variant="h5" fontWeight={500} mb={2}>Companies</Typography>
    <List
      filters={companyFilters}
      actions={<CompanyListActions />}
      empty={false} 
      sx={{ "& .RaList-content": { boxShadow: "none", border: "0.5px solid", borderColor: "divider", borderRadius: 2 } }}
    >
      <Datagrid rowClick={false} bulkActionButtons={false}>
        <TextField source="name"      />
        <TextField source="contact_email"  />
        <TextField source="contact_phone"  />
        <UrlField  source="year_founded"   />
        <TextField source="status"/>
        <EditButton   />
        <DeleteButton />
      </Datagrid>
    </List>
  </Box>
);

export default CompanyList;