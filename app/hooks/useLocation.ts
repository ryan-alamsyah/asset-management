
import { useEffect, useState } from "react";
import { createClient } from "../utils/supabase/client";


export interface Location {
  id: number;
  locationName: string;
}

export const useLocation = () => {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLocations = async () => {
      setLoading(true);

      const supabase = createClient();

      const { data, error } = await supabase.from('assetLocation')
        .select("id, locationName")
        .order("locationName");

      if (error) {
        console.error(error);
      } else {
        setLocations(data ?? []);
      }

      setLoading(false);
    };

    fetchLocations();
  }, []);

  return { locations, loading };
};
