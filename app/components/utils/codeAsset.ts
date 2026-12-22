import { createClient } from "@/app/utils/supabase/client"




export const autoCodeAsset = async (index: number) => {
    const supabase = await createClient();

    const { data, error } = await supabase.from('dataAsset').select("*")

    if (error) {
          console.log("Gagal mengambil jumlah order", error);
    return null;
    }
const nextNumber = data?.length + 1 + (index);

const formatedId = `TAG${String(nextNumber).padStart(6,"0")}`


return formatedId;
}