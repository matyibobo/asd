import ToggleSwitch from "./ToggleSwitch"

type ExtensionCardType = {
    icon: string,
    title: string,
    description: string
}

function ExtensionCard(prop: ExtensionCardType){

    return(
        <div className="ectensionCard">
            <div>
                <div className="icon">(prop.icon)</div>
                <div>
                    <h3>(prop.title)</h3>
                    <p>(prop.description)</p>
                </div>
            </div>
            <div>
                <button>Remove</button>
                <ToggleSwitch/>
            </div>
        </div>
    )
}

export default ExtensionCard