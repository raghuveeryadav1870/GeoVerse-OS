import { useLayer } from "../context/LayerContext";

export default function LayerSelector(){

    const {layer,setLayer}=useLayer();

    return(

        <div className="glass-panel absolute left-5 top-24 z-[1000] p-3">

            <select

                value={layer}

                onChange={(e)=>setLayer(e.target.value as any)}

                className="rounded-lg border border-white/10 bg-slate-900 p-2 text-white"

            >

                <option value="street">Street</option>

                <option value="satellite">Satellite</option>

                <option value="terrain">Terrain</option>

                <option value="dark">Dark</option>

            </select>

        </div>

    )

}
