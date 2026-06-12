"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site/site-header";

type OrderMode = "delivery" | "collect";

type StoreLocation = {
  id: string;
  name: string;
  shortName: string;
  address: string;
  city: string;
  province: string;
  eta: string;
  position: [number, number];
};

type SearchResult = {
  id: string;
  label: string;
  subtitle: string;
  storeId: string;
};

const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: "hatfield",
    name: "Cook Hatfield",
    shortName: "Hatfield",
    address: "1106 Burnett Street, Hatfield",
    city: "Pretoria",
    province: "Gauteng",
    eta: "20–30 min",
    position: [-25.7479, 28.2365],
  },
  {
    id: "sandton",
    name: "Cook Sandton",
    shortName: "Sandton",
    address: "5th Street, Sandton",
    city: "Johannesburg",
    province: "Gauteng",
    eta: "25–35 min",
    position: [-26.1076, 28.0567],
  },
  {
    id: "rosebank",
    name: "Cook Rosebank",
    shortName: "Rosebank",
    address: "Bath Avenue, Rosebank",
    city: "Johannesburg",
    province: "Gauteng",
    eta: "20–30 min",
    position: [-26.1457, 28.0413],
  },
  {
    id: "umhlanga",
    name: "Cook Umhlanga",
    shortName: "Umhlanga",
    address: "1 Palm Boulevard, Umhlanga",
    city: "Durban",
    province: "KwaZulu-Natal",
    eta: "30–40 min",
    position: [-29.7266, 31.0847],
  },
  {
    id: "seapoint",
    name: "Cook Sea Point",
    shortName: "Sea Point",
    address: "Main Road, Sea Point",
    city: "Cape Town",
    province: "Western Cape",
    eta: "25–35 min",
    position: [-33.9154, 18.3872],
  },
];

const ADDRESS_RESULTS: SearchResult[] = [
  {
    id: "addr-1",
    label: "1106 Burnett Street, Hatfield",
    subtitle: "Pretoria, Gauteng",
    storeId: "hatfield",
  },
  {
    id: "addr-2",
    label: "1277 Arcadia Street, Hatfield",
    subtitle: "Pretoria, Gauteng",
    storeId: "hatfield",
  },
  {
    id: "addr-3",
    label: "5th Street, Sandton",
    subtitle: "Johannesburg, Gauteng",
    storeId: "sandton",
  },
  {
    id: "addr-4",
    label: "Bath Avenue, Rosebank",
    subtitle: "Johannesburg, Gauteng",
    storeId: "rosebank",
  },
  {
    id: "addr-5",
    label: "1 Palm Boulevard, Umhlanga",
    subtitle: "Durban, KwaZulu-Natal",
    storeId: "umhlanga",
  },
  {
    id: "addr-6",
    label: "Main Road, Sea Point",
    subtitle: "Cape Town, Western Cape",
    storeId: "seapoint",
  },
];

const PlaceOrderMap = dynamic(
  () =>
    import("@/components/place-order/place-order-map").then(
      (mod) => mod.PlaceOrderMap,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="h-full min-h-[58vh] w-full bg-[#a9d9ee] lg:min-h-[calc(100vh-6rem)]" />
    ),
  },
);

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-6 w-6 text-black/70"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 text-black/75"
      fill="currentColor"
    >
      <path d="M12 22s6-5.7 6-12a6 6 0 1 0-12 0c0 6.3 6 12 6 12Zm0-8.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 text-black/45"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export default function PlaceOrderPage() {
  const [mode, setMode] = useState<OrderMode>("delivery");
  const [addressQuery, setAddressQuery] = useState("");
  const [selectedStoreId, setSelectedStoreId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const filteredResults = useMemo(() => {
    const query = addressQuery.trim().toLowerCase();

    if (!query) return ADDRESS_RESULTS.slice(0, 5);

    return ADDRESS_RESULTS.filter((result) => {
      const haystack = `${result.label} ${result.subtitle}`.toLowerCase();
      return haystack.includes(query);
    }).slice(0, 6);
  }, [addressQuery]);

  const selectedStore =
    STORE_LOCATIONS.find((store) => store.id === selectedStoreId) ?? null;

  function handleSelectResult(result: SearchResult) {
    setAddressQuery(result.label);
    setSelectedStoreId(result.storeId);
    setSearchOpen(false);
  }

  function handleCurrentLocation() {
    setAddressQuery("1106 Burnett Street, Hatfield");
    setSelectedStoreId("hatfield");
    setSearchOpen(false);
  }

  function handleStoreCardClick(storeId: string) {
    const store = STORE_LOCATIONS.find((item) => item.id === storeId);
    setSelectedStoreId(storeId);
    if (store) {
      setAddressQuery(store.address);
    }
    setSearchOpen(false);
  }

  return (
    <>
      <SiteHeader />

      <main className="bg-[#efede2]">
        <section className="grid min-h-[calc(100vh-6rem)] grid-cols-1 lg:grid-cols-[40%_60%]">
          <aside className="border-r border-black/10 bg-[#f3f3f3] px-4 py-4 md:px-5 md:py-5">
            <div className="mx-auto flex h-full w-full max-w-[42rem] flex-col">
              <div className="rounded-2xl bg-[#f2c11f] p-[3px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
                <div className="grid grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setMode("delivery")}
                    className={`h-12 rounded-[14px] text-center text-[1.05rem] font-semibold transition ${
                      mode === "delivery"
                        ? "bg-[#0b4f3c] text-white"
                        : "bg-transparent text-[#0b4f3c]"
                    }`}
                  >
                    Delivery
                  </button>

                  <button
                    type="button"
                    onClick={() => setMode("collect")}
                    className={`h-12 rounded-[14px] text-center text-[1.05rem] font-semibold transition ${
                      mode === "collect"
                        ? "bg-[#0b4f3c] text-white"
                        : "bg-transparent text-[#0b4f3c]"
                    }`}
                  >
                    Collect
                  </button>
                </div>
              </div>

              <div className="mt-8">
                <h1 className="text-[2.1rem] font-bold tracking-[-0.03em] text-black/80">
                  New address
                </h1>

                <div className="relative mt-5">
                  <label className="flex h-[62px] items-center gap-4 rounded-[22px] border border-black/25 bg-white px-4 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
                    <SearchIcon />
                    <input
                      type="text"
                      value={addressQuery}
                      onChange={(event) => {
                        setAddressQuery(event.target.value);
                        setSearchOpen(true);
                      }}
                      onFocus={() => setSearchOpen(true)}
                      placeholder="Enter your address, e.g. Hatfield, Pretoria"
                      className="w-full bg-transparent text-[1.15rem] text-black/75 outline-none placeholder:text-black/45"
                    />
                  </label>

                  {searchOpen && filteredResults.length > 0 ? (
                    <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-30 overflow-hidden rounded-[20px] border border-black/10 bg-white shadow-[0_14px_40px_rgba(0,0,0,0.12)]">
                      {filteredResults.map((result) => (
                        <button
                          key={result.id}
                          type="button"
                          onClick={() => handleSelectResult(result)}
                          className="flex w-full items-center justify-between gap-4 border-b border-black/8 px-4 py-3 text-left transition hover:bg-black/[0.03] last:border-b-0"
                        >
                          <div>
                            <div className="text-[1rem] font-semibold tracking-[-0.02em] text-black/82">
                              {result.label}
                            </div>
                            <div className="mt-0.5 text-[0.95rem] text-black/55">
                              {result.subtitle}
                            </div>
                          </div>

                          <ChevronIcon />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <button
                  type="button"
                  onClick={handleCurrentLocation}
                  className="mx-auto mt-6 flex items-center gap-3 text-[1.1rem] font-medium text-black/80 transition hover:opacity-70"
                >
                  <PinIcon />
                  <span>Current location</span>
                </button>
              </div>

              <div className="mt-12">
                <h2 className="text-[1.95rem] font-bold tracking-[-0.03em] text-black/82">
                  Your addresses
                </h2>

                <p className="mt-5 text-[1.15rem] leading-[1.35] text-black/72">
                  You haven&apos;t created an address yet.
                </p>

                <button
                  type="button"
                  className="mt-6 h-[54px] w-full rounded-[12px] bg-[#f2c11f] px-6 text-center text-[1.15rem] font-semibold tracking-[-0.02em] text-[#0b4f3c] transition hover:brightness-[0.98]"
                >
                  Log in for saved addresses
                </button>
              </div>

              {selectedStore ? (
                <div className="mt-8 rounded-[20px] border border-black/10 bg-white px-4 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
                  <div className="text-[0.88rem] font-semibold uppercase tracking-[0.06em] text-[#0b4f3c]/60">
                    Selected store
                  </div>

                  <div className="mt-2 text-[1.2rem] font-bold tracking-[-0.03em] text-[#0b4f3c]">
                    {selectedStore.name}
                  </div>

                  <div className="mt-1 text-[1rem] leading-[1.35] text-black/65">
                    {selectedStore.address}, {selectedStore.city}
                  </div>

                  <div className="mt-3 inline-flex rounded-full bg-[#f2c11f]/25 px-3 py-1 text-[0.92rem] font-semibold text-[#0b4f3c]">
                    {mode === "delivery"
                      ? `Estimated delivery ${selectedStore.eta}`
                      : "Collect from this store"}
                  </div>
                </div>
              ) : null}
            </div>
          </aside>

          <div className="relative min-h-[58vh] overflow-hidden bg-[#a9d9ee] lg:min-h-[calc(100vh-6rem)]">
            <PlaceOrderMap
              mode={mode}
              locations={STORE_LOCATIONS}
              selectedStoreId={selectedStoreId}
            />

            <div className="pointer-events-none absolute left-4 right-4 top-4 z-[500] hidden md:block lg:left-5 lg:right-auto lg:w-[20rem]">
              <div className="pointer-events-auto flex max-h-[calc(100vh-10rem)] flex-col gap-3 overflow-y-auto pr-1">
                {STORE_LOCATIONS.map((store) => {
                  const isActive = selectedStoreId === store.id;

                  return (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => handleStoreCardClick(store.id)}
                      className={`rounded-[18px] border px-4 py-4 text-left shadow-[0_14px_30px_rgba(0,0,0,0.12)] backdrop-blur-sm transition ${
                        isActive
                          ? "border-[#0b4f3c] bg-[#f2c11f] text-[#0b4f3c]"
                          : "border-white/70 bg-white/92 text-[#0b4f3c] hover:bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[1rem] font-bold tracking-[-0.02em]">
                            {store.name}
                          </div>
                          <div className="mt-1 text-[0.95rem] leading-[1.35] opacity-70">
                            {store.address}, {store.city}
                          </div>
                        </div>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[0.78rem] font-semibold ${
                            isActive
                              ? "bg-[#0b4f3c] text-white"
                              : "bg-[#0b4f3c]/8 text-[#0b4f3c]"
                          }`}
                        >
                          {mode === "delivery" ? store.eta : "Collect"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="absolute bottom-4 left-4 right-4 z-[500] md:hidden">
              <div className="flex gap-3 overflow-x-auto pb-1">
                {STORE_LOCATIONS.map((store) => {
                  const isActive = selectedStoreId === store.id;

                  return (
                    <button
                      key={store.id}
                      type="button"
                      onClick={() => handleStoreCardClick(store.id)}
                      className={`min-w-[16rem] rounded-[18px] border px-4 py-4 text-left shadow-[0_14px_30px_rgba(0,0,0,0.12)] backdrop-blur-sm transition ${
                        isActive
                          ? "border-[#0b4f3c] bg-[#f2c11f] text-[#0b4f3c]"
                          : "border-white/70 bg-white/92 text-[#0b4f3c]"
                      }`}
                    >
                      <div className="text-[1rem] font-bold tracking-[-0.02em]">
                        {store.shortName}
                      </div>
                      <div className="mt-1 text-[0.92rem] leading-[1.35] opacity-70">
                        {store.city}, {store.province}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
