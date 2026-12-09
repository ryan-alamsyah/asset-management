import { useEffect, useState} from "react";
import { createClient } from "@/app/utils/supabase/client";


interface RiwayatResponse {
    tiket_id: string;
    action: string;
    dpp: string;
    cycle: string;
}

export const useFetchApiRiwayat = () => {
  const [riwayatPrecise, setRiwayatPrecise] = useState<RiwayatResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchApiRiwayat = async () => {
    const supabase = createClient();

    try {
      setIsLoading(true);

      const { data, error } = await supabase
        .from("riwayat_precise")
        .select("*");

      if (error) throw error;

     setRiwayatPrecise([...(data || [])]);
      
      
    } catch (error) {
      console.error(error);
      setRiwayatPrecise([]);
    } finally {
      setIsLoading(false);
    }
  } 

useEffect (() => {
   
   fetchApiRiwayat();
  }, []);

 

  return {
    riwayatPrecise,
    setRiwayatPrecise,
    isLoading,
    fetchApiRiwayat,
  };
};