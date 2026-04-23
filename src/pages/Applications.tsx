import {
  List, Datagrid, TextField, UrlField,
  EditButton, DeleteButton, SearchInput, SelectInput,
  CreateButton, FilterButton, TopToolbar, DateField, ReferenceField
} from "react-admin";
import { Typography, Box } from "@mui/material";

const applicationFilters = [
  <SearchInput source="name@ilike" alwaysOn />,
    <SelectInput source="status" choices={[
    { id: "pending",     name: "Pending"     },
    { id: "reviewed",    name: "Reviewed"    },
    { id: "shortlisted", name: "Shortlisted" },
    { id: "rejected",    name: "Rejected"    },
  ]} />,
];

const ApplicationListActions = () => (
  <TopToolbar sx={{ alignItems: "center", gap: 1 }}>
    <FilterButton />
    <CreateButton variant="contained" />
  </TopToolbar>
);

const ApplicationList = () => (
  <Box sx={{ padding: "20px" }}>
    <Typography variant="h5" fontWeight={500} mb={2}>Applications</Typography>
    <List
      filters={applicationFilters}
      actions={<ApplicationListActions/>}
      empty={false} 
      sx={{ "& .RaList-content": { boxShadow: "none", border: "0.5px solid", borderColor: "divider", borderRadius: 2 } }}
    >
      <Datagrid rowClick={false} bulkActionButtons={false}>
        <ReferenceField source="job_id" reference="jobs" label="Job">
          <TextField source="title" />
        </ReferenceField>

         <ReferenceField source="job_id" reference="jobs" label="Company" link={false}>
          <ReferenceField source="company_id" reference="companies" link={false}>
            <TextField source="name" />
          </ReferenceField>
        </ReferenceField>

        <TextField source="applicant_id"  />
        <TextField source="full_name"  />
        <UrlField  source="email" />
        <TextField source="phone"/>
        <UrlField source="cl_url" label="Cover letter"/>
        <UrlField source="cv_url" label="Resume"/>
        <TextField source="status"/>
        <DateField source="applied_at"/>
        <EditButton   />
        <DeleteButton />
      </Datagrid>
    </List>
  </Box>
);

export default ApplicationList;