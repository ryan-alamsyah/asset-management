import { TextField, SelectChangeEvent, Divider, Select, InputLabel, FormControl, MenuItem, Autocomplete } from "@mui/material";
import { PlusIcon, Trash, X } from "lucide-react";
import { Controller, SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import React, { useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "@/app/hooks/useLocation";


{
  /* */
}




const FormSchema = z.object({
  PoNumber: z.string(),
  BastNumber: z.string(),
  dateBast: z.string(),
  datePo: z.string(),
  vendor: z.string(),
 description: z.string(),
  items: z.array(
    z.object({
      assetName: z.string(),
      serialNumber: z.string(),
      assetCategory: z.string(),
      assetType: z.string(),
      brand: z.string(),
      assetLocation: z.string(),
     assetCode: z.string(),
      price: z.string(),

    })
  )




})

type FormValues = z.infer<typeof FormSchema>;


interface formAssetProps {
  onClick: () => void;
  isSubmitting: boolean;
  onSubmit: SubmitHandler<FormValues>;
  showModals: boolean;
  onSelectChange: (e: SelectChangeEvent<string>) => void;
}



export const ModalsFormAsset = ({
  onClick,
  onSubmit,
  showModals,
  isSubmitting,
}: formAssetProps) => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    shouldUnregister: true,
    defaultValues: {
      assetCode: "",
      items: [
        {
          assetName: "",
        }

      ]
    }
  });

  const { loading, locations } = useLocation();

  useEffect(() => {
    if (!showModals) {
      reset();
    }
  }, [showModals, reset]);


  const onInvalid = (errors: any) => {
    console.log("Zod Validation Error ❌:", errors);
  };


  const { fields, remove, append
  } = useFieldArray({
    control,
    name: "items",
  })

  return (
    <>

      <div
        className={`fixed inset-0 z-50 overflow-hidden bg-slate-900/40 transition-opacity duration-300 ${showModals
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="relative w-full h-full  ">
          <div
            className={`absolute top-0 right-0 p-4 bg-white shadow-xl transition-transform duration-300 ease-in-out ${showModals ? "translate-0" : "translate-x-full"}`}>
            <form onSubmit={handleSubmit(onSubmit, onInvalid)}>
              <div className="w-6xl  ">

                <div className="flex  items-center pb-2 justify-between border-b border-b-slate-200  ">
                  <span>
                    <h2 className=" font-bold flex items-center gap-2 text-emerald-700">Add New Asset
                    </h2>
                    <p className=" text-[12px] text-emerald-700">Register a new company asset</p>
                  </span>
                  <button
                    type="button"
                    onClick={onClick}
                    className=" cursor-pointer text-red-500"
                  >
                    <X />
                  </button>
                </div>



                <div className="p-4 h-screen overflow-y-scroll scrollbar-thin scrollbar-thumb-slate-100 ">
                  <div className="  ">
                    <div className="space-y-4  ">
                      <Divider textAlign={"center"}> <p className="text-slate-700 font-semibold py-6 ">Procurement Information</p>
                      </Divider>
                      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-2">
                        <div className="flex flex-col">
                          <TextField
                            error={!!errors.PoNumber}
                            id="outlined-basic"
                            label="PO Number"
                            variant="outlined"
                            {...register('PoNumber')}
                            type="text"

                          />
                        </div>

                        <div className="flex flex-col">
                          <TextField
                            error={!!errors.datePo}
                            id="outlined-basic"
                            label="Tanggal PO"
                            variant="outlined"
                            {...register('datePo')}
                            type="date"
                            slotProps={{
                              inputLabel: {
                                shrink: true,
                              }
                            }}

                          />
                        </div>

                        <div className="flex flex-col">
                          <TextField
                            error={!!errors.BastNumber}
                            id="outlined-basic"
                            label="Nomor BAST"
                            variant="outlined"
                            {...register('BastNumber')}
                            type="text"

                          />
                        </div>

                        <div className="flex flex-col">
                          <TextField
                            error={!!errors.dateBast}
                            id="outlined-basic"
                            label="Tanggal BAST "
                            variant="outlined"
                            {...register('dateBast')}
                            type="date"
                            slotProps={{
                              inputLabel: {
                                shrink: true,
                              }
                            }}

                          />
                        </div>

                        <div className="flex flex-col">
                          <TextField
                            error={!!errors.vendor}
                            id="outlined-basic"
                            label="Vendor"
                            variant="outlined"
                            {...register('vendor')}
                            type="text"

                          />
                        </div>

                        {/* 
                        <FormControl fullWidth> 
                          <InputLabel id="demo-simple-select-label">
                            Kategori Asset
                          </InputLabel>
                          <Select
                            labelId="demo-simple-select-label"
                            id="demo-simple-select"
                            label="Kategori Asset"
                            name="kategoriAsset"
                            value={formAssets?.kategoriAsset || ''
                            }
                            onChange={onSelectChange}
                          >
                            <MenuItem value="In Progress">In Progress</MenuItem>
                            <MenuItem value="Return AR">Return AR</MenuItem>
                            <MenuItem value="Request">Request NPK</MenuItem>
                            <MenuItem value="Resubmit">Resubmit</MenuItem>
                            <MenuItem value="Submit">Submit</MenuItem>
                            <MenuItem value="Reject">Reject Invoice</MenuItem>
                            <MenuItem value="HOLD">HOLD</MenuItem>
                          </Select>
                        </FormControl>
                        */}

                      </div>
                    </div>


                    <div className="space-y-4 ">
                      <Divider textAlign={"center"}> <p className="text-slate-700 font-semibold py-6 ">Asset Information</p>
                      </Divider>
                      {fields.map((field, index) => (
                        <div key={field.id}>
                          <div className="gap-4 border p-4  rounded-xl bg-emerald-50/40">
                            <div className="flex justify-between mb-4">
                              <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1">
                                <p className="text-[11px] font-semibold tracking-wide text-emerald-800">
                                  {`Asset Item ${index + 1}`}
                                </p>
                              </span>
                              <span>
                               <button type="button" onClick={() => remove(index)}>
                                  <Trash className="text-red-300 hover:text-red-500 cursor-pointer" />
                                </button>
                              </span>
                            </div>

                            <div className="flex flex-col gap-4">
                              <div className="grid grid-cols-4 gap-4">
                                <TextField
                                  label="Asset Code"
                                  type="text"
                                  {...register(`items.${index}.assetCode`)}
                                  slotProps={{
                                    input: {
                                      readOnly: true,
                                      disabled: true,
                                    },
                                    inputLabel: {
                                      shrink: true,
                                    }
                                  }}
                                />
                                <TextField
                                  label="Asset Name"
                                  type="text"
                                  sx={{ minWidth: 250 }}
                                  {...register(`items.${index}.assetName`)}
                                />


                                <Controller
                                  name={`items.${index}.assetCategory`}
                                  control={control}

                                  render={({ field: selectField }) => (

                                    <FormControl
                                      sx={{ minWidth: 250 }}
                                      error={!!errors.items?.[index]?.assetCategory}
                                    >
                                      <InputLabel id={`select-label-${index}`}>
                                        Asset Category
                                      </InputLabel>
                                      <Select
                                        {...selectField}
                                        labelId={`select-label-${index}`}
                                        id={`select-${index}`}
                                        label="Asset Category"

                                        {...register(`items.${index}.assetCategory`)}
                                      >
                                        <MenuItem value="Asset">
                                          Alat Kantor
                                        </MenuItem>
                                        <MenuItem value="Sewa">
                                          Alat Rumah Tangga
                                        </MenuItem>
                                        <MenuItem value="Beli Putus">
                                          Kendaraan
                                        </MenuItem>
                                      </Select>
                                    </FormControl>

                                  )}
                                />
                                <Controller
                                  name={`items.${index}.assetType`}
                                  control={control}

                                  render={({ field: selectField }) => (

                                    <FormControl
                                      sx={{ minWidth: 150 }}
                                      error={!!errors.items?.[index]?.assetType}
                                    >
                                      <InputLabel id={`select-label-${index}`}>
                                        Asset Type
                                      </InputLabel>
                                      <Select
                                        {...selectField}
                                        labelId={`select-label-${index}`}
                                        id={`select-${index}`}
                                        label="Asset Type"

                                        {...register(`items.${index}.assetType`)}
                                      >
                                        <MenuItem value="Asset">
                                          Asset
                                        </MenuItem>
                                        <MenuItem value="Sewa">
                                          Sewa
                                        </MenuItem>
                                        <MenuItem value="Beli Putus">
                                          Beli Putus
                                        </MenuItem>
                                      </Select>
                                    </FormControl>


                                  )}
                                />
                                
                              </div>
                              <div className="grid grid-cols-4 gap-4">
                                <TextField
                                  label="Brand / Merk"
                                  type="text"
                                  {...register(`items.${index}.brand`)}
                                />
                                <TextField
                                  label="Serial Number"
                                  type="text"
                                  {...register(`items.${index}.serialNumber`)}
                                />
                                <TextField
                                  label="Price"
                                  type="number"
                                  {...register(`items.${index}.price`)}
                                />
                                <Controller
                                  name={`items.${index}.assetLocation`}
                                  control={control}
                                  render={({ field, fieldState }) => (
                                    <Autocomplete
                                      options={locations}
                                      loading={loading}
                                      getOptionLabel={(option) =>
                                        option.locationName || ""
                                      }
                                      isOptionEqualToValue={(option, value) =>
                                        option.locationName === value.locationName}
                                      value={
                                        locations.find(
                                          (loc) => loc.locationName === field.value
                                        ) || null
                                      }
                                      onChange={(_, newValue) => {
                                        field.onChange(newValue?.locationName ?? null);
                                      }}
                                      renderInput={(params) => (
                                        <TextField
                                          {...params}
                                          label="Asset Location"

                                          placeholder="Search location..."
                                          {...register(`items.${index}.assetLocation`)}
                                          error={!!fieldState.error}
                                          helperText={fieldState.error?.message}
                                        />
                                      )}
                                    />
                                  )}
                                />

                               

                              </div>
                            </div>
                          </div>
                        </div>
                         
                      ))}
                      <div className="border-t border-slate-200 mt-4">
                        <button
                          type="button"
                          className="text-blue-500 px-2 py-1 flex items-center gap-2 hover:bg-blue-100 cursor-pointer border border-dashed border-slate-300 rounded-lg mt-2"
                          onClick={() =>
                            append({
                              assetCode: "",
                              assetName: "",
                              serialNumber: "",
                              assetCategory: "",
                              assetType: "",
                              brand: "",
                              price: "",
                              assetLocation: "",
                            
                            })
                          }
                        >
                          <PlusIcon /> Add Items
                        </button>
                      </div>
                          
                      <TextField
                                  label="Description"
                                  type="text"
                                  {...register("description")}
                                />
                      

                      {/* 
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 l">

                        <div className="flex flex-col">
                          <TextField
                            error={!!errors.assetName}
                            id="outlined-basic"
                            label="Nama Asset"
                            variant="outlined"
                            {...register('assetName')}
                            type="text"

                          />
                          {errors.assetName && (
                            <p className="text-red-500 text-[10px] ">
                              {errors.assetName?.message}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-4 flex-col">
                          <TextField
                            error={!!errors.serialNumber}
                            helperText={errors.serialNumber?.message}
                            id="outlined-basic"
                            label="Serial Number"
                            variant="outlined"
                            {...register('serialNumber')}
                            onChange={onInputChange}
                            type="text"
                            name="serialNumber"
                          />

                          <TextField
                            id="outlined-basic"
                            label="Harga Asset"
                            variant="outlined"
                            type="number"
                            onChange={onInputChange}
                            name="hargaAsset"
                          />
                          <TextField
                            id="outlined-basic"
                            label="Vendor"
                            variant="outlined"
                            type="text"
                            onChange={onInputChange}
                            name="Vendor"
                          />
                          <TextField
                            id="outlined-basic"
                            label="Catatan"
                            variant="outlined"
                            onChange={onInputChange}
                            type="text"
                            name="notes"
                          />
                        </div>
                      </div>
                      */}
                    </div>
                  </div>

                  <div className="relative h-22 lg:h-56 border-t-2 mt-6  ">
                    <div className=" absolute top-6 right-0 ">
                      <div>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className={`flex items-center justify-center gap-2 px-4 py-2 rounded text-white ${isSubmitting
                            ? "bg-gray-400"
                            : "bg-blue-500 hover:bg-blue-950 cursor-pointer"
                            } `}
                        >
                          {isSubmitting && (
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                          )}
                          {isSubmitting ? "Menyimpan..." : "Simpan"}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
