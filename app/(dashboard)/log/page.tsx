import { Suspense } from "react";
import Loading from "../dashboard/Loading"
import LogPage from "./logPage";
import { createClient } from "../../utils/supabase/server";


const Log = async () => {

const supabase = await createClient();

const { data } = await supabase.from('riwayat_precise').select('*');


    return (
        <>
         <p className="text-slate-700 p-4 font-bold">Log Aktivitas</p>
        <Suspense fallback={<Loading />}>
         <LogPage initialData={data || []}
         />
      </Suspense>
        </>
    )
}

export default Log;