import { DashboardLayout } from "@/components/dashboard-layout";
import VoterInfoApp from "@/components/modules/voter-database/add-voter/VoterInfo";
import React from "react";

const AddVoter = () => {
  return (
    <DashboardLayout>
      <VoterInfoApp />
    </DashboardLayout>
  );
};

export default AddVoter;
