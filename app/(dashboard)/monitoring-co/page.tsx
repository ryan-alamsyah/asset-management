import { Suspense } from "react";
import Loading from "../dashboard/Loading";
import { createClient } from "../../utils/supabase/server";
import { PageMonitoringCo } from "./pageMonitoringCo";


export const metadata = {
  title: "Monitoring CO",
};

const MonitoringCo = async () => {
  const supabase = await createClient();
  
  const { data } = await supabase.from('db_co').select('*');


  return (
    <>
      <p className="text-slate-700 p-4 font-bold"> Monitoring Tagihan CO</p>
      <Suspense fallback={<Loading />}>
        <PageMonitoringCo initialData={data || []} />
      </Suspense>
    </>
  );
};

export default MonitoringCo;
