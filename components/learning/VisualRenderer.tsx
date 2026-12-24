"use client";
import Class7Visuals from "@/components/learning/Class7Visuals";
import Class6SSTVisuals from "@/components/learning/Class6SSTVisuals";
import Class7Chapter2Visuals from "@/components/learning/Class7Chapter2Visuals";
import Class7Chapter3Visuals from "@/components/learning/Class7Chapter3Visuals";
import Class7Chapter4Visuals from "@/components/learning/Class7Chapter4Visuals";
import Class7Chapter5Visuals from "@/components/learning/Class7Chapter5Visuals";
import Class7Chapter6Visuals from "@/components/learning/Class7Chapter6Visuals";
import Class7Chapter7Visuals from "@/components/learning/Class7Chapter7Visuals";
import Class7Chapter8Visuals from "@/components/learning/Class7Chapter8Visuals";
import Class7Chapter9Visuals from "@/components/learning/Class7Chapter9Visuals";
import Class7Chapter10Visuals from "@/components/learning/Class7Chapter10Visuals";
import Class7Chapter11Visuals from "@/components/learning/Class7Chapter11Visuals";
import Class7Chapter12Visuals from "@/components/learning/Class7Chapter12Visuals";
import { AirPollutionGraphic, TajAcidRainGraphic, GreenhouseGlobalWarmingGraphic, ReduceAirPollutionGraphic, WaterPollutionGraphic, PotableWaterConservationGraphic } from "@/components/learning/Chapter18Visuals";
import { NightSkyGraphic, MoonFeaturesGraphic, StarsConstellationsGraphic, SolarSystemPlanetsGraphic, OtherSolarMembersGraphic } from "@/components/learning/Chapter17Visuals";
import { ReflectionLawsGraphic, ImageReflectionGraphic, MultipleImagesDispersionGraphic, HumanEyeGraphic, EyeCareBrailleGraphic } from "@/components/learning/Chapter16Visuals";
import { ChargingChargesGraphic, TransferEarthingGraphic, LightningSafetyGraphic, EarthquakeGraphic, EarthquakeProtectionGraphic } from "@/components/learning/Chapter15Visuals";
import { LiquidConductionGraphic, ChemicalEffectsGraphic, ElectroplatingGraphic } from "@/components/learning/Chapter14Visuals";

import { VibratingBodyGraphic, HumanVoiceGraphic, SoundMediumGraphic, EarHearingGraphic, SoundPropertiesGraphic, AudibleRangeGraphic, NoisePollutionGraphic } from "@/components/learning/Chapter13Visuals";
import {
  ForceMotionShapeGraphic,
  ContactNonContactGraphic,
  PressureSurfaceAreaGraphic,
  LiquidGasAtmosphericPressureGraphic,
} from "@/components/learning/Chapter11RemainingVisuals";
import { FrictionFactorsGraphic, StaticSlidingRollingGraphic, FrictionFriendFoeGraphic, IncreasingReducingFrictionGraphic, FluidFrictionGraphic } from "@/components/learning/Chapter12Visuals";


import {
  AdolescencePubertyGraphic,
  ChangesAtPubertyGraphic,
  SecondarySexualHormonesGraphic,
  ReproductivePhaseGraphic,
  SexDeterminationGraphic,
  OtherHormonesGraphic,
  ReproductiveHealthGraphic,
} from "@/components/learning/Chapter10Visuals";


import {
  ReproductionModesGraphic,
  FertilisationGraphic,
  EmbryoDevelopmentGraphic,
  AsexualCloningGraphic,
} from "@/components/learning/Chapter9Visuals";


import {
  CellDiscoveryGraphic,
  CellVarietyGraphic,
  CellPartsGraphic,
  NucleusGenesTypesGraphic,
  VacuolesPlastidsComparisonGraphic,
} from "@/components/learning/Chapter8Visuals";

import ForceGraphic from "@/components/learning/ForceGraphic";
import NetForceGraphic from "@/components/learning/NetForceGraphic";
import ConceptGraphic, { WeedsGraphic } from "@/components/learning/ConceptGraphic";
import ProcessGraphic from "@/components/learning/ProcessGraphic";
import ClassificationGraphic from "@/components/learning/ClassificationGraphic";
import ComparisonGraphic from "@/components/learning/ComparisonGraphic";
import CauseEffectGraphic from "@/components/learning/CauseEffectGraphic";

import {
  DeforestationGraphic,
  ProtectedAreasGraphic,
  FloraFaunaEndemicGraphic,
  EndangeredEcosystemGraphic,
  MigrationRecyclingReforestationGraphic,
} from "@/components/learning/Chapter7Visuals";
import {
  WhatIsCombustionGraphic,
  IgnitionFireControlGraphic,
  TypesOfCombustionGraphic,
  FlameStructureGraphic,
  FuelEfficiencyEnvironmentGraphic,
} from "@/components/learning/Chapter6Visuals";
import {
  NaturalResourcesGraphic,
  CoalProductsGraphic,
  PetroleumRefiningGraphic,
  NaturalGasPetrochemicalsGraphic,
  ConservationGraphic,
} from "@/components/learning/Chapter5Visuals";
import {
  MetalNonMetalPropertiesGraphic,
  OxygenWaterReactionsGraphic,
  AcidBaseDisplacementGraphic,
  MetalsNonMetalsUsesGraphic,
} from "@/components/learning/Chapter4Visuals";
import {
  SyntheticFibreConceptGraphic,
  SyntheticFibreTypesGraphic,
  SyntheticFibreCharacteristicsGraphic,
  PlasticTypesGraphic,
  PlasticPropertiesGraphic,
  PlasticEnvironmentGraphic,
} from "@/components/learning/Chapter3Visuals";
import {
  FriendlyMicroorganismsGraphic,
  MedicinalEnvironmentGraphic,
  FoodPreservationGraphic,
  NitrogenCycleGraphic,
} from "@/components/learning/Chapter2Visuals";

type VisualElement = {
  id: string;
  type: string;
  label?: string;
  value?: string | number | null;
  valueSource?: "source" | "illustrative" | null;
  direction?: "left" | "right" | "up" | "down" | null;
  description?: string;
};

type VisualPlan = {
  title: string;
  subtitle?: string;
  description?: string;
  elements: VisualElement[];
  connections: {
    from: string;
    to: string;
    label?: string;
    direction?: "left" | "right" | "up" | "down" | null;
  }[];
  steps: string[];
  importantObjects: string[];
  avoidObjects: string[];
};

type VisualRendererProps = {
  visualType?: string;
  chapterId: string;
  sectionId: string;
  section: {
    title: string;
    imagePrompt?: string;
    visualPlan?: VisualPlan;
  };
};

export default function VisualRenderer({
  visualType,
  chapterId,
  sectionId,
  section,
}: VisualRendererProps) {
if (chapterId === "class7-science-chapter2") {
  return (
    <Class7Chapter2Visuals
      sectionId={sectionId}
      sectionTitle={section.title}
    />
  );
}
if (chapterId === "class7-science-chapter3") {
  return (
    <Class7Chapter3Visuals
      sectionId={sectionId}
      sectionTitle={section.title}
    />
  );
}
if (chapterId === "class7-science-chapter4") {
  return (
    <Class7Chapter4Visuals
      sectionId={sectionId}
      sectionTitle={section.title}
    />
  );
}
if (chapterId === "class7-science-chapter5") {
  return (
    <Class7Chapter5Visuals
      sectionId={sectionId}
      sectionTitle={section.title}
    />
  );
}
  if (chapterId === "class7-science-chapter6") {
  return (
    <Class7Chapter6Visuals
      sectionId={sectionId}
      sectionTitle={section.title}
    />
  );
}
  if (chapterId === "class7-science-chapter7") {
    return (
      <Class7Chapter7Visuals
        sectionId={sectionId}
        sectionTitle={section.title}
      />
    );
  }
  if (chapterId === "class7-science-chapter8") {
    return (
      <Class7Chapter8Visuals
        sectionId={sectionId}
        sectionTitle={section.title}
      />
    );
  }
  if (chapterId === "class7-science-chapter9") {
    return (
      <Class7Chapter9Visuals
        sectionId={sectionId}
        sectionTitle={section.title}
      />
    );
  }
  if (chapterId === "class7-science-chapter10") {
    return (
      <Class7Chapter10Visuals
        sectionId={sectionId}
        sectionTitle={section.title}
      />
    );
  }  if (chapterId === "class7-science-chapter11") {
    return (
      <Class7Chapter11Visuals
        sectionId={sectionId}
        sectionTitle={section.title}
      />
    );
  }
  if (chapterId === "class7-science-chapter12") {
    return (
      <Class7Chapter12Visuals
        sectionId={sectionId}
        sectionTitle={section.title}
      />
    );
  }
  if (chapterId.startsWith("class7-science-chapter")) {
    return (
      <Class7Visuals
        sectionId={sectionId}
        sectionTitle={section.title}
      />
    );
  }
if (chapterId.startsWith("class6-sst-chapter")) {
  return (
    <Class6SSTVisuals
      sectionId={sectionId}
      sectionTitle={section.title}
    />
  );
}
  if (chapterId === "2") {
    const title = section.title.toLowerCase();

    if (title.includes("friendly microorganisms")) {
      return <FriendlyMicroorganismsGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("medicinal uses and environmental clean-up")) {
      return <MedicinalEnvironmentGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("harmful microorganisms and disease carriers")) {
      return <CauseEffectGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("food poisoning and preservation methods")) {
      return <FoodPreservationGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("nitrogen fixation and the nitrogen cycle")) {
      return <NitrogenCycleGraphic visualPlan={section.visualPlan} />;
    }
  }
  if (chapterId === "3") {
    const title = section.title.toLowerCase();

    if (title.includes("what are synthetic fibres")) {
      return <SyntheticFibreConceptGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("types of synthetic fibres")) {
      return <SyntheticFibreTypesGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("characteristics of synthetic fibres")) {
      return <SyntheticFibreCharacteristicsGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("plastics and their types")) {
      return <PlasticTypesGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("plastics as materials of choice")) {
      return <PlasticPropertiesGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("plastics and the environment")) {
      return <PlasticEnvironmentGraphic visualPlan={section.visualPlan} />;
    }
  }
  if (chapterId === "4") {
    const title = section.title.toLowerCase();

    if (title.includes("physical properties of metals and non-metals")) {
      return <MetalNonMetalPropertiesGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("reactions with oxygen and water")) {
      return <OxygenWaterReactionsGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("reactions with acids, bases, and displacement reactions")) {
      return <AcidBaseDisplacementGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("uses of metals, non-metals, and elements")) {
      return <MetalsNonMetalsUsesGraphic visualPlan={section.visualPlan} />;
    }
  }
  if (chapterId === "5") {
    const title = section.title.toLowerCase();

    if (title.includes("types of natural resources")) {
      return <NaturalResourcesGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("coal and coal products")) {
      return <CoalProductsGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("petroleum and petroleum refining")) {
      return <PetroleumRefiningGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("natural gas and petrochemicals")) {
      return <NaturalGasPetrochemicalsGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("conservation of natural resources")) {
      return <ConservationGraphic visualPlan={section.visualPlan} />;
    }
  }
  if (chapterId === "6") {
    const title = section.title.toLowerCase();

    if (title.includes("what is combustion")) {
      return <WhatIsCombustionGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("ignition temperature and controlling fire")) {
      return <IgnitionFireControlGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("types of combustion")) {
      return <TypesOfCombustionGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("flame and structure of a flame")) {
      return <FlameStructureGraphic visualPlan={section.visualPlan} />;
    }

    if (title.includes("fuels, fuel efficiency, and environment")) {
      return <FuelEfficiencyEnvironmentGraphic visualPlan={section.visualPlan} />;
    }
  }
  if (chapterId === "7") {
    switch (sectionId) {
      case "1":
        return <DeforestationGraphic visualPlan={section.visualPlan} />;

      case "2":
        return <ProtectedAreasGraphic visualPlan={section.visualPlan} />;

      case "3":
        return <FloraFaunaEndemicGraphic visualPlan={section.visualPlan} />;

      case "4":
        return <EndangeredEcosystemGraphic visualPlan={section.visualPlan} />;

      case "5":
        return (
          <MigrationRecyclingReforestationGraphic
            visualPlan={section.visualPlan}
          />
        );

      default:
        break;
    }
  }

    if (chapterId === "8") {
    switch (sectionId) {
      case "1":
        return <CellDiscoveryGraphic visualPlan={section.visualPlan} />;

      case "2":
        return <CellVarietyGraphic visualPlan={section.visualPlan} />;

      case "3":
        return <CellPartsGraphic visualPlan={section.visualPlan} />;

      case "4":
        return <NucleusGenesTypesGraphic visualPlan={section.visualPlan} />;

      case "5":
        return (
          <VacuolesPlastidsComparisonGraphic
            visualPlan={section.visualPlan}
          />
        );

      default:
        break;
    }
  }
  if (chapterId === "9") {
    switch (sectionId) {
      case "1":
        return <ReproductionModesGraphic visualPlan={section.visualPlan} />;

      case "2":
        return <FertilisationGraphic visualPlan={section.visualPlan} />;

      case "3":
        return <EmbryoDevelopmentGraphic visualPlan={section.visualPlan} />;

      case "4":
        return <AsexualCloningGraphic visualPlan={section.visualPlan} />;

      default:
        break;
    }
  }
  if (chapterId === "10") {
    switch (sectionId) {
      case "1":
        return <AdolescencePubertyGraphic visualPlan={section.visualPlan} />;

      case "2":
        return <ChangesAtPubertyGraphic visualPlan={section.visualPlan} />;

      case "3":
        return (
          <SecondarySexualHormonesGraphic
            visualPlan={section.visualPlan}
          />
        );

      case "4":
        return <ReproductivePhaseGraphic visualPlan={section.visualPlan} />;

      case "5":
        return <SexDeterminationGraphic visualPlan={section.visualPlan} />;

      case "6":
        return <OtherHormonesGraphic visualPlan={section.visualPlan} />;

      case "7":
        return <ReproductiveHealthGraphic visualPlan={section.visualPlan} />;

      default:
        break;
    }
  }
  if (chapterId === "11") {
    switch (sectionId) {
      case "3":
        return <ForceMotionShapeGraphic visualPlan={section.visualPlan} />;

      case "4":
        return <ContactNonContactGraphic visualPlan={section.visualPlan} />;

      case "5":
        return <PressureSurfaceAreaGraphic visualPlan={section.visualPlan} />;

      case "6":
        return (
          <LiquidGasAtmosphericPressureGraphic
            visualPlan={section.visualPlan}
          />
        );

      default:
        break;
    }
  }
if (chapterId === "12") {
  if (section.title === "Force of Friction and Factors Affecting It") return <FrictionFactorsGraphic visualPlan={section.visualPlan} />;
  if (section.title === "Static, Sliding, and Rolling Friction") return <StaticSlidingRollingGraphic visualPlan={section.visualPlan} />;
  if (section.title === "Friction: A Necessary Evil") return <FrictionFriendFoeGraphic visualPlan={section.visualPlan} />;
  if (section.title === "Increasing and Reducing Friction") return <IncreasingReducingFrictionGraphic visualPlan={section.visualPlan} />;
  if (section.title === "Fluid Friction") return <FluidFrictionGraphic visualPlan={section.visualPlan} />;
}

  if (chapterId === "13") {
    if (section.title === "Sound is Produced by a Vibrating Body") return <VibratingBodyGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Sound Produced by Humans") return <HumanVoiceGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Sound Needs a Medium for Propagation") return <SoundMediumGraphic visualPlan={section.visualPlan} />;
    if (section.title === "We Hear Sound Through Our Ears") return <EarHearingGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Amplitude, Frequency, Loudness, and Pitch") return <SoundPropertiesGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Audible and Inaudible Sounds") return <AudibleRangeGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Noise and Noise Pollution") return <NoisePollutionGraphic visualPlan={section.visualPlan} />;
  }
  if (chapterId === "14") {
    if (section.title === "Do Liquids Conduct Electricity?") return <LiquidConductionGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Chemical Effects of Electric Current") return <ChemicalEffectsGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Electroplating") return <ElectroplatingGraphic visualPlan={section.visualPlan} />;
  }
  if (chapterId === "15") {
    if (section.title === "Charging by Rubbing and Types of Charges") return <ChargingChargesGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Transfer of Charge and Earthing") return <TransferEarthingGraphic visualPlan={section.visualPlan} />;
    if (section.title === "The Story of Lightning and Lightning Safety") return <LightningSafetyGraphic visualPlan={section.visualPlan} />;
    if (section.title === "What is an Earthquake?") return <EarthquakeGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Protection Against Earthquakes") return <EarthquakeProtectionGraphic visualPlan={section.visualPlan} />;
  }
  if (chapterId === "16") {
    if (section.title === "What Makes Things Visible and Laws of Reflection") return <ReflectionLawsGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Image Formation, Luminous Objects, and Types of Reflection") return <ImageReflectionGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Multiple Images, Kaleidoscope, and Dispersion of Light") return <MultipleImagesDispersionGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Structure and Working of the Human Eye") return <HumanEyeGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Care of the Eyes and the Braille System") return <EyeCareBrailleGraphic visualPlan={section.visualPlan} />;
  }
  if (chapterId === "17") {
    if (section.title === "Night Sky and Celestial Objects") return <NightSkyGraphic visualPlan={section.visualPlan} />;
    if (section.title === "The Moon and its Features") return <MoonFeaturesGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Stars and Constellations") return <StarsConstellationsGraphic visualPlan={section.visualPlan} />;
    if (section.title === "The Solar System and the Planets") return <SolarSystemPlanetsGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Other Members of the Solar System and Satellites") return <OtherSolarMembersGraphic visualPlan={section.visualPlan} />;
  }
  if (chapterId === "18") {
    if (section.title === "Air Pollution and Air Pollutants") return <AirPollutionGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Case Study: The Taj Mahal and Acid Rain") return <TajAcidRainGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Greenhouse Effect and Global Warming") return <GreenhouseGlobalWarmingGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Measures to Reduce Air Pollution") return <ReduceAirPollutionGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Water Pollution and Its Causes") return <WaterPollutionGraphic visualPlan={section.visualPlan} />;
    if (section.title === "Potable Water and Water Conservation") return <PotableWaterConservationGraphic visualPlan={section.visualPlan} />;
  }
switch (visualType) {
    case "force_diagram":
      return <ForceGraphic />;

    case "net_force":
      return <NetForceGraphic visualPlan={section.visualPlan} />;

    case "concept_diagram": {
      const title = section.title.toLowerCase();

      if (title.includes("protection from weeds")) {
        return <WeedsGraphic visualPlan={section.visualPlan} />;
      }

      return <ConceptGraphic visualPlan={section.visualPlan} />;
    }

    case "process_diagram":
      return <ProcessGraphic visualPlan={section.visualPlan} />;

    case "classification":
      return <ClassificationGraphic visualPlan={section.visualPlan} />;

    case "comparison_diagram": if (section.title === "Contact and Non-Contact Forces") { return <ContactNonContactGraphic visualPlan={section.visualPlan} />; }
      if (section.title === "Contact and Non-Contact Forces") {
        return <ContactNonContactGraphic visualPlan={section.visualPlan} />;
      }
      return <ComparisonGraphic visualPlan={section.visualPlan} />;

    case "cause_effect":
      return <CauseEffectGraphic visualPlan={section.visualPlan} />;

    case "cycle_diagram":
    case "system_diagram":
      return (
        <div className="rounded-2xl border border-[#E9DDF6] bg-[#FAF9FC] p-6">
          <p className="font-semibold text-[#6B5B95]">
            Visual type: {visualType}
          </p>
          <p className="mt-2 text-[#666675]">
            This visual template is not built yet.
          </p>
        </div>
      );

    case "force_effects": if (section.title === "Effects of Force on Motion and Shape") { return <ForceMotionShapeGraphic visualPlan={section.visualPlan} />; }
      if (section.title === "Effects of Force on Motion and Shape") {
        return <ForceMotionShapeGraphic visualPlan={section.visualPlan} />;
      }
      return (
        <div className="rounded-2xl border border-[#E9DDF6] bg-[#FAF9FC] p-6">
          <p className="font-semibold text-[#6B5B95]">
            Visual type: {visualType}
          </p>
          <p className="mt-2 text-[#666675]">
            This visual template is not built yet.
          </p>
        </div>
      );

    case "force_comparison":
      return (
        <div className="rounded-2xl border border-[#E9DDF6] bg-[#FAF9FC] p-6">
          <p className="font-semibold text-[#6B5B95]">
            Visual type: {visualType}
          </p>
          <p className="mt-2 text-[#666675]">
            This visual template is not built yet.
          </p>
        </div>
      );

    case "pressure_area": if (section.title === "Pressure and Surface Area") { return <PressureSurfaceAreaGraphic visualPlan={section.visualPlan} />; }
      if (section.title === "Pressure and Surface Area") {
        return <PressureSurfaceAreaGraphic visualPlan={section.visualPlan} />;
      }
      return (
        <div className="rounded-2xl border border-[#E9DDF6] bg-[#FAF9FC] p-6">
          <p className="font-semibold text-[#6B5B95]">
            Visual type: {visualType}
          </p>
          <p className="mt-2 text-[#666675]">
            This visual template is not built yet.
          </p>
        </div>
      );

    case "pressure_types": if (section.title === "Pressure Exerted by Liquids, Gases, and Atmosphere") { return <LiquidGasAtmosphericPressureGraphic visualPlan={section.visualPlan} />; }
      if (section.title === "Pressure Exerted by Liquids, Gases, and Atmosphere") {
        return (
          <LiquidGasAtmosphericPressureGraphic
            visualPlan={section.visualPlan}
          />
        );
      }
      return (
        <div className="rounded-2xl border border-[#E9DDF6] bg-[#FAF9FC] p-6">
          <p className="font-semibold text-[#6B5B95]">
            Visual type: {visualType}
          </p>
          <p className="mt-2 text-[#666675]">
            This visual template is not built yet.
          </p>
        </div>
      );

    case "ai_illustration":
    default:
      return (
        <div className="overflow-hidden rounded-2xl border border-[#E9DDF6] bg-[#FAF9FC]">
          <img
            src={`http://127.0.0.1:5000/section-image-file/${chapterId}/${sectionId}`}
            alt={`Visual explanation for ${section.title}`}
            className="h-auto w-full object-contain"
          />
        </div>
      );
  }
}






















































