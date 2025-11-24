import Slider from "../Sliders/Slider"
import { aisliderData } from "./aislider"
import { dssliderData } from "./dsslider"

export const Homeslider= () => {
    return(<>
     <Slider
      sliderTitle="Artificial Intelligence"
      sliderSubtitle="Lorem ipsum dolor sit "
      sliderDescription="Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus ipsam dolorem cum quisquam, quas rerum, hic, laborum ab voluptas esse incidunt et aspernatur provident deserunt?"
      items={aisliderData}
    />
     <Slider
      sliderTitle="Digial Simulation"
      sliderSubtitle="Lorem ipsum dolor sit "
      sliderDescription="Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus ipsam dolorem cum quisquam, quas rerum, hic, laborum ab voluptas esse incidunt et aspernatur provident deserunt?"
      items={dssliderData}
    />
    
    </>)
}