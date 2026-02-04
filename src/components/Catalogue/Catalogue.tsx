import type { Item } from "../../MinecraftItemBuilder.tsx";

interface CatalogueProps {
    catalogueWidth: number,
    availableItems: Item[],
    catalogueItems: Item[],
    handleItemDragStart: Function,//TODO: Fix linting
    handleItemDragEnd: Function,//TODO: Fix linting
    searchTerm: string;
}


export function Catalogue (props: CatalogueProps){

    return(
          <div
            style={{ width: `${props.catalogueWidth}px` }}
            className="bg-stone-900 flex flex-col"
          >
            <div className="p-4 border-b-2 border-stone-700">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-amber-400">
                  Item Catalogue
                </h2>
                <div className="text-xs text-stone-400">
                  {props.availableItems.length} / {props.catalogueItems.length}
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {props.availableItems.length > 0 ? (
                <div className="grid grid-cols-3 gap-2">
                  {props.availableItems.map((item) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) =>
                        props.handleItemDragStart(e, item, { type: "catalogue" })
                      }
                      onDragEnd={props.handleItemDragEnd}
                      className="bg-stone-800 border-2 border-stone-600 p-2 rounded cursor-grab active:cursor-grabbing hover:border-amber-600 transition-colors"
                      title={item.name}
                    >
                      <img
                        src={item.sprite}
                        alt={item.name}
                        className="w-8 h-8 mx-auto pixelated pointer-events-none"
                      />
                      <div className="text-xs text-center mt-1 truncate pointer-events-none">
                        {item.name}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center text-stone-500 mt-8">
                  <p className="text-sm">
                    {props.searchTerm
                      ? "No items match your search"
                      : "All items assigned!"}
                  </p>
                </div>
              )}
            </div>
          </div>
    );
}