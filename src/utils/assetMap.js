// Auto-generated asset map using Vite's glob import
// Use import.meta.glob with eager:true for broader compatibility
const modules = import.meta.glob('../assets/*.{jpg,jpeg,png,svg}', { eager: true });

export const ASSET_MAP = Object.fromEntries(
  Object.entries(modules).map(([path, mod]) => {
    const name = path.split('/').pop();
    // mod may be the module namespace or the URL string depending on config
    const url = (mod && mod.default) ? mod.default : mod;
    return [name, url];
  })
);

export default ASSET_MAP;
