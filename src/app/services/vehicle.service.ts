import { Injectable } from '@angular/core';
import { vehicle } from './vehicle';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  vehicles:vehicle[]=[
      {
        vehicleId: 1,
        vehicleName: "Pulsar 150",
        vehicleCompany: "Bajaj",
        vehiclePrice: 100000,
        vehicleType: "Bike",
        vehicleImage: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/185667/pulsar-150-right-side-view-9.jpeg?isig=0",
        fuelType: "Petrol",
        availableTime: "8:00 AM - 6:00 PM",
        seatingCapacity: 2,
        rating: 4.5
      },
      {
        vehicleId: 2,
        vehicleName: "Activa 6G",
        vehicleCompany: "Honda",
        vehiclePrice: 80000,
        vehicleType: "Bike",
        vehicleImage: "https://cdn.bikedekho.com/processedimages/honda/activa-6g/source/activa-6g65e80a97062a4.jpg",
        fuelType: "Petrol",
        availableTime: "7:00 AM - 5:00 PM",
        seatingCapacity: 2,
        rating: 4.4
      },
      {
        vehicleId: 3,
        vehicleName: "Royal Enfield Classic",
        vehicleCompany: "Royal Enfield",
        vehiclePrice: 180000,
        vehicleType: "Bike",
        vehicleImage: "https://cdn.bikedekho.com/processedimages/royal-enfield/classic-650/source/classic-650672c3fe4afb06.jpg",
        fuelType: "Petrol",
        availableTime: "9:00 AM - 6:00 PM",
        seatingCapacity: 2,
        rating: 4.7
      },
      {
        vehicleId: 4,
        vehicleName: "Swift",
        vehicleCompany: "Maruti Suzuki",
        vehiclePrice: 700000,
        vehicleType: "Car",
        vehicleImage: "https://imgd.aeplcdn.com/664x374/n/cw/ec/54399/swift-exterior-right-front-three-quarter-63.jpeg?q=80",
        fuelType: "Petrol",
        availableTime: "9:00 AM - 6:00 PM",
        seatingCapacity: 5,
        rating: 4.6
      },
      {
        vehicleId: 5,
        vehicleName: "Creta",
        vehicleCompany: "Hyundai",
        vehiclePrice: 1200000,
        vehicleType: "Car",
        vehicleImage: "https://imgd.aeplcdn.com/370x208/n/cw/ec/41564/hyundai-creta-right-front-three-quarter9.jpeg?q=80",
        fuelType: "Diesel",
        availableTime: "8:00 AM - 7:00 PM",
        seatingCapacity: 5,
        rating: 4.8
      },
      {
        vehicleId: 6,
        vehicleName: "Splendor Plus",
        vehicleCompany: "Hero",
        vehiclePrice: 75000,
        vehicleType: "Bike",
        vehicleImage: "https://imgd.aeplcdn.com/1280x720/n/cw/ec/15109/splendor-plus-right-side-view-2.png?isig=0",
        fuelType: "Petrol",
        availableTime: "7:00 AM - 6:00 PM",
        seatingCapacity: 2,
        rating: 4.3
      },
      {
        vehicleId: 7,
        vehicleName: "Fortuner",
        vehicleCompany: "Toyota",
        vehiclePrice: 3200000,
        vehicleType: "Car",
        vehicleImage: "https://tse4.mm.bing.net/th/id/OIP.O3spTKoXloGnXc3fLe3_owHaEK?pid=Api&P=0&h=180",
        fuelType: "Diesel",
        availableTime: "9:00 AM - 7:00 PM",
        seatingCapacity: 7,
        rating: 4.9
      },
      {
        vehicleId: 8,
        vehicleName: "Apache RTR 160",
        vehicleCompany: "TVS",
        vehiclePrice: 110000,
        vehicleType: "Bike",
        vehicleImage: "https://bd.gaadicdn.com/processedimages/tvs/apache-160/source/v_apache-160-disc1527611799.jpg",
        fuelType: "Petrol",
        availableTime: "8:00 AM - 6:00 PM",
        seatingCapacity: 2,
        rating: 4.5
      },
      {
        vehicleId: 9,
        vehicleName: "Thar",
        vehicleCompany: "Mahindra",
        vehiclePrice: 1500000,
        vehicleType: "Car",
        vehicleImage: "https://wallpaperaccess.com/full/2189949.jpg",
        fuelType: "Diesel",
        availableTime: "10:00 AM - 8:00 PM",
        seatingCapacity: 4,
        rating: 4.8
      },
      {
        vehicleId: 10,
        vehicleName: "Bullet 350",
        vehicleCompany: "Royal Enfield",
        vehiclePrice: 170000,
        vehicleType: "Bike",
        vehicleImage: "https://tse4.mm.bing.net/th/id/OIP.sT6k61Rrj-nnIbb4avjcBQHaD4?pid=Api&P=0&h=180",
        fuelType: "Petrol",
        availableTime: "9:00 AM - 7:00 PM",
        seatingCapacity: 2,
        rating: 4.6
      },
      {
        vehicleId: 11,
        vehicleName: "Baleno",
        vehicleCompany: "Maruti Suzuki",
        vehiclePrice: 800000,
        vehicleType: "Car",
        vehicleImage: "https://cdni.autocarindia.com/Utils/ImageResizer.ashx?n=https://cms.haymarketindia.net/model/uploads/modelimages/Maruti-Suzuki-Baleno-040320222001.jpg&h=578&w=872&c=1",
        fuelType: "Petrol",
        availableTime: "8:00 AM - 6:00 PM",
        seatingCapacity: 5,
        rating: 4.7
      },
      {
        vehicleId: 12,
        vehicleName: "KTM Duke 200",
        vehicleCompany: "KTM",
        vehiclePrice: 190000,
        vehicleType: "Bike",
        vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.8t9ujqp4n3p1e8Uw9ia0dwHaEo?pid=Api&P=0&h=180",
        fuelType: "Petrol",
        availableTime: "10:00 AM - 6:00 PM",
        seatingCapacity: 2,
        rating: 4.5
      },
      {
        vehicleId: 13,
        vehicleName: "Scorpio N",
        vehicleCompany: "Mahindra",
        vehiclePrice: 2000000,
        vehicleType: "Car",
        vehicleImage: "https://imgd.aeplcdn.com/664x374/n/cw/ec/40432/scorpio-n-exterior-right-front-three-quarter-77.avif?isig=0&q=80",
        fuelType: "Diesel",
        availableTime: "9:00 AM - 7:00 PM",
        seatingCapacity: 7,
        rating: 4.9
      },
      {
        vehicleId: 14,
        vehicleName: "Hornet 2.0",
        vehicleCompany: "Honda",
        vehiclePrice: 135000,
        vehicleType: "Bike",
        vehicleImage: "https://tse3.mm.bing.net/th/id/OIP.eCbnQHCb94at5SrtWk8MkwHaFj?pid=Api&P=0&h=180",
        fuelType: "Petrol",
        availableTime: "8:00 AM - 6:00 PM",
        seatingCapacity: 2,
        rating: 4.4
      },
      {
        vehicleId: 15,
        vehicleName: "City",
        vehicleCompany: "Honda",
        vehiclePrice: 1500000,
        vehicleType: "Car",
        vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.-db4-P3_vvxYQTi_Qrs3VQHaEK?pid=Api&P=0&h=180",
        fuelType: "Petrol",
        availableTime: "9:00 AM - 7:00 PM",
        seatingCapacity: 5,
        rating: 4.8
      },
      {
          vehicleId: 16,
          vehicleName: "Dzire",
          vehicleCompany: "Maruti Suzuki",
          vehiclePrice: 750000,
          vehicleType: "Car",
          vehicleImage: "https://www.autovista.in/assets/img/new_cars_colour_variants/new-dzire-colour-magma-grey.jpg",
          fuelType: "Petrol",
          availableTime: "8:00 AM - 6:00 PM",
          seatingCapacity: 5,
          rating: 4.5
        },
        {
          vehicleId: 17,
          vehicleName: "XUV700",
          vehicleCompany: "Mahindra",
          vehiclePrice: 2500000,
          vehicleType: "Car",
          vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.mweYKsExhVwd-4IFa8HvdQHaEK?pid=Api&P=0&h=180",
          fuelType: "Diesel",
          availableTime: "9:00 AM - 7:00 PM",
          seatingCapacity: 7,
          rating: 4.8
        },
        {
          vehicleId: 18,
          vehicleName: "FZ-S V3",
          vehicleCompany: "Yamaha",
          vehiclePrice: 120000,
          vehicleType: "Bike",
          vehicleImage: "https://www.bikes4sale.in/pictures/default/yamaha-fz-s-fi-ver-4-0-dlx/yamaha-fz-s-fi-ver-4-0-dlx-pic-7.jpg",
          fuelType: "Petrol",
          availableTime: "9:00 AM - 6:00 PM",
          seatingCapacity: 2,
          rating: 4.6
        },
        {
          vehicleId: 19,
          vehicleName: "Kiger",
          vehicleCompany: "Renault",
          vehiclePrice: 700000,
          vehicleType: "Car",
          vehicleImage: "https://www.rushlane.com/wp-content/uploads/2021/02/2021-renault-kiger-rs-sport-render-3-2.jpg",
          fuelType: "Petrol",
          availableTime: "8:00 AM - 6:00 PM",
          seatingCapacity: 5,
          rating: 4.4
        },
        {
          vehicleId: 20,
          vehicleName: "Discover 125",
          vehicleCompany: "Bajaj",
          vehiclePrice: 65000,
          vehicleType: "Bike",
          vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.p5KycTUQspRlhktu4EY5rgHaF7?pid=Api&P=0&h=180",
          fuelType: "Petrol",
          availableTime: "7:00 AM - 5:00 PM",
          seatingCapacity: 2,
          rating: 4.3
        },
        {
          vehicleId: 21,
          vehicleName: "EcoSport",
          vehicleCompany: "Ford",
          vehiclePrice: 1100000,
          vehicleType: "Car",
          vehicleImage: "https://ic1.maxabout.us/autos/cars_india/F/2020/12/ford-ecosport-thunder-canyon-ridge.jpg",
          fuelType: "Diesel",
          availableTime: "9:00 AM - 6:00 PM",
          seatingCapacity: 5,
          rating: 4.7
        },
        {
          vehicleId: 22,
          vehicleName: "Splendor iSmart",
          vehicleCompany: "Hero",
          vehiclePrice: 85000,
          vehicleType: "Bike",
          vehicleImage: "https://www.classyprice.com.bd/images/hero-splendor-ismart-plus.jpg",
          fuelType: "Petrol",
          availableTime: "8:00 AM - 5:00 PM",
          seatingCapacity: 2,
          rating: 4.5
        },
        {
          vehicleId: 23,
          vehicleName: "Alto 800",
          vehicleCompany: "Maruti Suzuki",
          vehiclePrice: 500000,
          vehicleType: "Car",
          vehicleImage: "https://www.autovista.in/assets/img/new_cars_colour_variants/alto-800-colour-superior-white.jpg",
          fuelType: "Petrol",
          availableTime: "9:00 AM - 6:00 PM",
          seatingCapacity: 5,
          rating: 4.3
        },
        {
          vehicleId: 24,
          vehicleName: "Nexon",
          vehicleCompany: "Tata",
          vehiclePrice: 800000,
          vehicleType: "Car",
          vehicleImage: "https://imgd-ct.aeplcdn.com/1056x660/n/qet39va_1599265.jpg?q=75",
          fuelType: "Diesel",
          availableTime: "9:00 AM - 7:00 PM",
          seatingCapacity: 5,
          rating: 4.8
        },
        {
          vehicleId: 25,
          vehicleName: "Dominar 400",
          vehicleCompany: "Bajaj",
          vehiclePrice: 220000,
          vehicleType: "Bike",
          vehicleImage: "https://tse3.mm.bing.net/th/id/OIP.dPesyfQQvP9OEffKYS9rNAHaFj?pid=Api&P=0&h=180",
          fuelType: "Petrol",
          availableTime: "9:00 AM - 6:00 PM",
          seatingCapacity: 2,
          rating: 4.7
        },
        {
          vehicleId: 26,
          vehicleName: "Seltos",
          vehicleCompany: "Kia",
          vehiclePrice: 1500000,
          vehicleType: "Car",
          vehicleImage: "https://imgd.aeplcdn.com/0X0/n/cw/ec/33372/seltos-exterior-right-front-three-quarter.jpeg?q=85",
          fuelType: "Diesel",
          availableTime: "8:00 AM - 7:00 PM",
          seatingCapacity: 5,
          rating: 4.9
        },
        {
          vehicleId: 27,
          vehicleName: "Hero Maestro",
          vehicleCompany: "Hero",
          vehiclePrice: 70000,
          vehicleType: "Bike",
          vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.Sh2NCV-o40OGwHrVn4GpvgHaHI?pid=Api&P=0&h=180",
          fuelType: "Petrol",
          availableTime: "7:00 AM - 5:00 PM",
          seatingCapacity: 2,
          rating: 4.2
        },
        {
          vehicleId: 28,
          vehicleName: "Harrier",
          vehicleCompany: "Tata",
          vehiclePrice: 2000000,
          vehicleType: "Car",
          vehicleImage: "https://tse4.mm.bing.net/th/id/OIP.OQKJ8q5c7Pjae4uLDEODlQHaE6?pid=Api&P=0&h=180",
          fuelType: "Diesel",
          availableTime: "9:00 AM - 8:00 PM",
          seatingCapacity: 5,
          rating: 4.9
        },
        {
          vehicleId: 29,
          vehicleName: "Interceptor 650",
          vehicleCompany: "Royal Enfield",
          vehiclePrice: 300000,
          vehicleType: "Bike",
          vehicleImage: "https://tse3.mm.bing.net/th/id/OIP.aybt8lEdsFTVAdg2XlLOwQHaGw?pid=Api&P=0&h=180",
          fuelType: "Petrol",
          availableTime: "9:00 AM - 6:00 PM",
          seatingCapacity: 2,
          rating: 4.8
        },
        {
          vehicleId: 30,
          vehicleName: "Ciaz",
          vehicleCompany: "Maruti Suzuki",
          vehiclePrice: 1100000,
          vehicleType: "Car",
          vehicleImage: "https://tse4.mm.bing.net/th/id/OIP.b8MTdaCXI44GYlHla5TIoQHaFk?pid=Api&P=0&h=180",
          fuelType: "Petrol",
          availableTime: "8:00 AM - 7:00 PM",
          seatingCapacity: 5,
          rating: 4.6
        },
        {
            vehicleId: 31,
            vehicleName: "KTM RC 390",
            vehicleCompany: "KTM",
            vehiclePrice: 300000,
            vehicleType: "Bike",
            vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.rYmks9ZTWazbVnicU_NJFgHaGQ?pid=Api&P=0&h=180",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 6:00 PM",
            seatingCapacity: 2,
            rating: 4.7
          },
          {
            vehicleId: 32,
            vehicleName: "Hector",
            vehicleCompany: "MG",
            vehiclePrice: 1800000,
            vehicleType: "Car",
            vehicleImage: "https://gaadiwaadi.com/wp-content/uploads/2019/06/mg-hector-suv-india-1-1068x669.jpg",
            fuelType: "Diesel",
            availableTime: "9:00 AM - 8:00 PM",
            seatingCapacity: 5,
            rating: 4.8
          },
          {
            vehicleId: 33,
            vehicleName: "Fascino 125",
            vehicleCompany: "Yamaha",
            vehiclePrice: 90000,
            vehicleType: "Bike",
            vehicleImage: "https://stat.overdrive.in/wp-content/odgallery/2019/12/55016_2020_Yamaha_Fascino_FI_125_5.jpg",
            fuelType: "Petrol",
            availableTime: "7:00 AM - 5:00 PM",
            seatingCapacity: 2,
            rating: 4.4
          },
          {
            vehicleId: 34,
            vehicleName: "Tiago",
            vehicleCompany: "Tata",
            vehiclePrice: 600000,
            vehicleType: "Car",
            vehicleImage: "https://static.pbcdn.in/car-cdn/ModelImg/512.png",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 6:00 PM",
            seatingCapacity: 5,
            rating: 4.6
          },
          {
            vehicleId: 35,
            vehicleName: "Passion Pro",
            vehicleCompany: "Hero",
            vehiclePrice: 70000,
            vehicleType: "Bike",
            vehicleImage: "https://dealers-bd.heromotocorp.com/images/new-products-detail/hf-deluxe.png",
            fuelType: "Petrol",
            availableTime: "8:00 AM - 5:00 PM",
            seatingCapacity: 2,
            rating: 4.3
          },
          {
            vehicleId: 36,
            vehicleName: "Magnite",
            vehicleCompany: "Nissan",
            vehiclePrice: 750000,
            vehicleType: "Car",
            vehicleImage: "https://tse4.mm.bing.net/th/id/OIP.iC3Xr2JcefJNOtLloiEe8AHaE8?pid=Api&P=0&h=180",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 6:00 PM",
            seatingCapacity: 5,
            rating: 4.5
          },
          {
            vehicleId: 37,
            vehicleName: "Duke 390",
            vehicleCompany: "KTM",
            vehiclePrice: 280000,
            vehicleType: "Bike",
            vehicleImage: "https://images.hindustantimes.com/auto/img/2023/08/22/original/2024_KTM_390_Duke_side_1692690246007.jpg",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 7:00 PM",
            seatingCapacity: 2,
            rating: 4.8
          },
          {
            vehicleId: 38,
            vehicleName: "Brezza",
            vehicleCompany: "Maruti Suzuki",
            vehiclePrice: 1000000,
            vehicleType: "Car",
            vehicleImage: "https://autonexa.com/wp-content/uploads/2019/07/brezza-1-1024x556.jpg",
            fuelType: "Diesel",
            availableTime: "9:00 AM - 7:00 PM",
            seatingCapacity: 5,
            rating: 4.7
          },
          {
            vehicleId: 39,
            vehicleName: "XPulse 200",
            vehicleCompany: "Hero",
            vehiclePrice: 150000,
            vehicleType: "Bike",
            vehicleImage: "https://www.heromotor.com.tr/xpulse200/images/xPulse200-red.png",
            fuelType: "Petrol",
            availableTime: "8:00 AM - 5:00 PM",
            seatingCapacity: 2,
            rating: 4.5
          },
          {
            vehicleId: 40,
            vehicleName: "Compass",
            vehicleCompany: "Jeep",
            vehiclePrice: 2500000,
            vehicleType: "Car",
            vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.mPBtVbkOC8FMPtsrbrGRjwHaEK?pid=Api&P=0&h=180",
            fuelType: "Diesel",
            availableTime: "9:00 AM - 8:00 PM",
            seatingCapacity: 5,
            rating: 4.8
          },
          {
            vehicleId: 41,
            vehicleName: "TVS Jupiter",
            vehicleCompany: "TVS",
            vehiclePrice: 75000,
            vehicleType: "Bike",
            vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.p07duPkdnI3HCpSJAI4snQHaE8?pid=Api&P=0&h=180",
            fuelType: "Petrol",
            availableTime: "7:00 AM - 6:00 PM",
            seatingCapacity: 2,
            rating: 4.2
          },
          {
            vehicleId: 42,
            vehicleName: "Sonet",
            vehicleCompany: "Kia",
            vehiclePrice: 1000000,
            vehicleType: "Car",
            vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.O_1TgEpqVVSnpetbW_tB0AHaEj?pid=Api&P=0&h=180",
            fuelType: "Diesel",
            availableTime: "8:00 AM - 7:00 PM",
            seatingCapacity: 5,
            rating: 4.7
          },
          {
            vehicleId: 43,
            vehicleName: "Suzuki Gixxer SF",
            vehicleCompany: "Suzuki",
            vehiclePrice: 150000,
            vehicleType: "Bike",
            vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.B0V9CFk-8tpc7NsO8-O-tQHaFj?pid=Api&P=0&h=180",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 6:00 PM",
            seatingCapacity: 2,
            rating: 4.6
          },
          {
            vehicleId: 44,
            vehicleName: "Ertiga",
            vehicleCompany: "Maruti Suzuki",
            vehiclePrice: 1200000,
            vehicleType: "Car",
            vehicleImage: "https://imgd.aeplcdn.com/0X0/n/cw/ec/115777/ertiga-exterior-right-front-three-quarter-4.jpeg?isig=0&q=80",
            fuelType: "Diesel",
            availableTime: "9:00 AM - 8:00 PM",
            seatingCapacity: 7,
            rating: 4.8
          },
          {
            vehicleId: 45,
            vehicleName: "Apache RTR 200",
            vehicleCompany: "TVS",
            vehiclePrice: 130000,
            vehicleType: "Bike",
            vehicleImage: "https://tse1.mm.bing.net/th/id/OIP.uYp8mY0Dv4UFBzdCLBaglAHaEy?pid=Api&P=0&h=180",
            fuelType: "Petrol",
            availableTime: "8:00 AM - 6:00 PM",
            seatingCapacity: 2,
            rating: 4.7
          },
          {
            vehicleId: 46,
            vehicleName: "Verna",
            vehicleCompany: "Hyundai",
            vehiclePrice: 1500000,
            vehicleType: "Car",
            vehicleImage: "https://imgd.aeplcdn.com/0x0/n/ytdd7sa_1471624.jpg",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 6:00 PM",
            seatingCapacity: 5,
            rating: 4.6
          },
          {
            vehicleId: 47,
            vehicleName: "CBR 250R",
            vehicleCompany: "Honda",
            vehiclePrice: 200000,
            vehicleType: "Bike",
            vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.yVAjgDTuXSjwVlZkqIS1ZgHaF0?pid=Api&P=0&h=180",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 7:00 PM",
            seatingCapacity: 2,
            rating: 4.7
          },
          {
            vehicleId: 48,
            vehicleName: "XUV300",
            vehicleCompany: "Mahindra",
            vehiclePrice: 1200000,
            vehicleType: "Car",
            vehicleImage: "https://tse2.mm.bing.net/th/id/OIP.eX7xJJsVVBXbjtJSgerblwHaE8?pid=Api&P=0&h=180",
            fuelType: "Diesel",
            availableTime: "8:00 AM - 7:00 PM",
            seatingCapacity: 5,
            rating: 4.8
          },
          {
            vehicleId: 49,
            vehicleName: "Hornet 160R",
            vehicleCompany: "Honda",
            vehiclePrice: 125000,
            vehicleType: "Bike",
            vehicleImage: "https://img.indianautosblog.com/2016/08/Honda-CB-Hornet-160R-Striking-Green.jpg",
            fuelType: "Petrol",
            availableTime: "8:00 AM - 6:00 PM",
            seatingCapacity: 2,
            rating: 4.5
          },
          {
            vehicleId: 50,
            vehicleName: "Venue",
            vehicleCompany: "Hyundai",
            vehiclePrice: 900000,
            vehicleType: "Car",
            vehicleImage: "https://img.autocarindia.com/model/uploads/modelimages/Hyundai-Venue-060720221802.jpg",
            fuelType: "Petrol",
            availableTime: "9:00 AM - 7:00 PM",
            seatingCapacity: 5,
            rating: 4.6
          }
  ]

  getAllVehicles(){
    return of(this.vehicles)
  }

  getVehicleById(vid:any){
    return this.vehicles.find((v)=>v.vehicleId==vid)
  }

  addNewVehicle(newVehicle:vehicle){
    this.vehicles.push(newVehicle)
  }

  updateVehicles(vid:any,newVehicle:any){
    let index = this.vehicles.findIndex((v)=>v.vehicleId==vid)
    if(index != -1){
      this.vehicles.splice(index,1,newVehicle)
    }
  }

  deleteVehicle(vid:any){
    let index = this.vehicles.findIndex((v)=>v.vehicleId==vid)
    if(index != -1){
      this.vehicles.splice(index,1)
    }
  }

  getBikes(){
    return of(this.vehicles.filter((v)=>v.vehicleType=='Bike'))
  }

  getCars(){
    return of(this.vehicles.filter((v)=>v.vehicleType=='Car'))
  }

  constructor() { }
}
