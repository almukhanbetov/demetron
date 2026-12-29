import { Reveal } from "@/components/animations/reveal";
import { PageHero } from "@/components/layout/page-hero";
import { RequestBanner } from "@/components/layout/request-banner";
import { OrderVehicleButton } from "@/components/sections/order-vehicle-button";
import { VehicleSpecs } from "@/components/sections/vehicle-specs";
import { DemoNote } from "@/components/ui/demo-note";
import { VehicleDrawing } from "@/components/ui/vehicle-drawing";
import { routes } from "@/config/site";
import { vehicles } from "@/data/vehicles";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Автопарк",
  "Малотоннажные автомобили, среднетоннажные грузовики и магистральные фуры: грузоподъёмность, объём и габариты кузова.",
  routes.fleet,
);

export default function FleetPage() {
  return (
    <>
      <PageHero
        title="Автопарк"
        lead="Подберите автомобиль по грузоподъёмности, объёму и размерам кузова."
        image={{ src: "/images/hero-truck-mountains.jpg", position: "50% 72%" }}
      />
      <section aria-label="Каталог автомобилей" className="section-y">
        <div className="shell space-y-6">
          <DemoNote>
            Автомобили и характеристики демонстрационные, реальные данные
            появятся позже.
          </DemoNote>
          <ul className="space-y-6">
            {vehicles.map((vehicle) => (
              <li key={vehicle.id}>
                <Reveal className="grid overflow-hidden rounded-xl bg-white lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
                  <div className="flex items-end bg-steel px-5 pt-8 text-white sm:px-10 lg:pt-12">
                    <VehicleDrawing
                      vehicle={vehicle}
                      showDimensions
                      className="mx-auto max-h-96"
                    />
                  </div>
                  <div className="space-y-7 p-5 sm:p-8 xl:p-11">
                    <div>
                      <h2 className="type-tile">{vehicle.name}</h2>
                      <p className="mt-3 text-mute-light">
                        {vehicle.description}
                      </p>
                    </div>
                    <VehicleSpecs vehicle={vehicle} />
                    <OrderVehicleButton vehicle={vehicle} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <RequestBanner />
    </>
  );
}
