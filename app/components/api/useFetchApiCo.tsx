import { useEffect, useState} from "react";
import { createClient } from "@/app/utils/supabase/client";

interface TiketResponse {


  workOrder: string;
  project: string;
  noInv: string;
}

export const useFetchApiCo = () => {
  const [dataKu, setDataku] = useState<TiketResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchApiCo = async () => {
    const supabase = createClient();

    try {
      setIsLoading(true);

      const { data, error } = await supabase
        .from("db_co")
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
   
   fetchApiCo();
  }, []);

 

  return {
    dataKu,
    setDataku,
    isLoading,
    fetchApiCo,
  };
};