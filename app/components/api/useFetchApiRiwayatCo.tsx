import { useEffect, useState} from "react";
import { createClient } from "@/app/utils/supabase/client";


interface RiwayatResponse {
    wo_id: string;
    action: string;
    dpp: string;
    cycle: string;
}

export const useFetchApiRiwayatCo = () => {
  const [riwayatCo, setRiwayatCo] = useState<RiwayatResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchApiRiwayatCo = async () => {
    const supabase = createClient();

    try {
      setIsLoading(true);

      const { data, error } = await supabase
        .from("riwayat_co")
        .select("*");

      if (error) throw error;

     setRiwayatCo([...(data || [])]);
      
      
    } catch (error) {
      console.error(error);
      setRiwayatCo([]);
    } finally {
      setIsLoading(false);
    }
  } 

useEffect (() => {
   
   fetchApiRiwayatCo();
  }, []);

 

  return {
    riwayatCo,
    setRiwayatCo,
    isLoading,
    fetchApiRiwayatCo,
  };
};