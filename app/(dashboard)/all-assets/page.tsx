
import { createClient } from "../../utils/supabase/server"
import { Suspense } from "react"
import { AllAssetsPage } from "./allAssets"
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
        
        <Suspense fallback={<Loading />}>
            <AllAssetsPage  />
          </Suspense>
        </>
    )
}

export default Page