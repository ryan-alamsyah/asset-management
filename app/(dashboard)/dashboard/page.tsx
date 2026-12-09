import { createClient } from "../../utils/supabase/server";
import DashboarPage from "./dashbord";
import { Suspense } from "react";


export const metadata = {
  title: "Dashboard",
};

const Page = async () => {

   
  const supabase = await createClient();

  const [tiketRes, riwayatRes,  workOrderRes, riwayat_coRes] = await Promise.all(
    [
      supabase.from("dbprecise").select('id, tiket, action, cycle, created_at, dpp, project'),
      supabase.from("riwayat_precise").select('created_at, cycle, action, dpp, project, id, tiket_id, tiket'),
      supabase.from("db_co").select("id, cycle, action, workOrder"),
      supabase.from("riwayat_co").select("id, cycle, action, created_at, dpp, project, wo_id"),
    ],
  );

  const tiket = tiketRes.data ?? [];
  const riwayat = riwayatRes.data ?? [];
  const workOrder = workOrderRes.data ?? [];
  const riwayat_co = riwayat_coRes.data ?? [];

  return (
    <>
    <div className="py-2">
    <span className="text-slate-600 font-semibold ">Welcome back,<span className="text-blue-600"> Ryan Alamsyah</span></span>
    <p className="text-slate-600  text-xs">Dashboard</p>
    </div>
      <Suspense >
        <DashboarPage
          initialData={tiket || []}
          dbCo={workOrder || []}
          riwayat_precise={riwayat || []}
          riwayat_co={riwayat_co || []}
        />
      </Suspense>
    </>
  );
};

export default Page;