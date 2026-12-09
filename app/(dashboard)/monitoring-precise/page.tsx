
import { createClient } from "../../utils/supabase/server"
import { Suspense } from "react"
import { MonitoringTiketPage } from "./monitoringTiketPage"
import Loading from "../dashboard/Loading"


export const metadata = {
  title: "Monitoring Tiket",
};

const Page  =  async () => {

  {/* 
   const supabase = await createClient()
   

    const {data} = await supabase.from("dbprecise").select("*");
*/}
    


    return (
        <>
        <p className="text-slate-700 py-4 font-bold"> Monitoring Tiket</p>
        <Suspense fallback={<Loading />}>
            <MonitoringTiketPage  />
          </Suspense>
        </>
    )
}

export default Page