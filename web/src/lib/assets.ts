
export const ASSET_STATUSES = [
  "Assigned",
  "Stock",
  "Legal Hold",
  "Retired",
  "Repairable",
  "Damaged",
] as const;

export type AssetStatus = (typeof ASSET_STATUSES)[number];

export type Asset = {
  id: string;
  name: string;
  category: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  assignedTo: string;
  status: AssetStatus;
  purchaseDate: string;
  warrantyExpiry: string;
};

const STORAGE_KEY = "nexfleet_assets";

// Convert older status values to the new status names
function migrateStatus(status: string): AssetStatus {
  switch (status) {
    case "Available":
      return "Stock";
    case "Under Repair":
      return "Repairable";
    case "Assigned":
    case "Stock":
    case "Legal Hold":
    case "Retired":
    case "Repairable":
    case "Damaged":
      return status;
    default:
      return "Stock";
  }
}

// Retrieve all saved assets
export function getAssets(): Asset[] {
  if (typeof window === "undefined") return [];

  try {
    const storedAssets = localStorage.getItem(STORAGE_KEY);

    if (!storedAssets) return [];

    const assets = JSON.parse(storedAssets) as (Omit<Asset, "status"> & {
      status: string;
    })[];

    const migratedAssets: Asset[] = assets.map((asset) => ({
      ...asset,
      status: migrateStatus(asset.status),
    }));

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(migratedAssets)
    );

    return migratedAssets;
  } catch {
    return [];
  }
}

// Save an asset
export function addAsset(
  assetData: Omit<Asset, "id">
): Asset {
  const assets = getAssets();

  const newAsset: Asset = {
    ...assetData,
    id: crypto.randomUUID(),
  };

  const updatedAssets = [...assets, newAsset];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedAssets)
  );

  return newAsset;
}

// Retrieve one asset using its ID
export function getAssetById(id: string): Asset | undefined {
  return getAssets().find((asset) => asset.id === id);
}

// Delete an asset
export function deleteAsset(id: string): void {
  const updatedAssets = getAssets().filter(
    (asset) => asset.id !== id
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedAssets)
  );
}

// Update an existing asset
export function updateAsset(updatedAsset: Asset): void {
  const assets = getAssets();

  const updatedAssets = assets.map((asset) =>
    asset.id === updatedAsset.id ? updatedAsset : asset
  );

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updatedAssets)
  );
}
