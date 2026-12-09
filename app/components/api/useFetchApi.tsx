import { useEffect, useState} from "react";
import { createClient } from "@/app/utils/supabase/client";

interface TiketResponse {

  tiket: string;
  workOrder: string;
  noInv: string;
}

export const useFetchApi = () => {
  const [dataKu, setDataku] = useState<TiketResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchApi = async () => {
    const supabase = createClient();

    try {
      setIsLoading(true);

      const { data, error } = await supabase
        .from("dbprecise")
        .select("*");

      if (error) throw error;

     setDataku([...(data || [])]);
      
      
    } catch (error) {
      console.error(error);
      setDataku([]);
    } finally {
      setIsLoading(false);
    }
  } 

useEffect (() => {
   
   fetchApi();
  }, []);

 

  return {
    dataKu,
    setDataku,
    isLoading,
    fetchApi,
  };
};