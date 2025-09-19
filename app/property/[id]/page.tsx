'use client'

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchPropertyDetail } from "@/utils/fetchApi";

interface Property {
  title: string;
  description: string;
  price: number;
  coverPhoto?: { url: string };
  photos?: { url: string; id: number }[];
  location?: { name: string; slug: string }[];
  rooms?: number;
  baths?: number;
  area?: number;
  furnishingStatus?: string;
  phoneNumber?: {
    mobile?: string;
    whatsapp?: string;
    phone?: string;
  };
  agency?: {
    name: string;
    logo?: { url: string };
  };
}

const PropertyPage = () => {
  const { id } = useParams();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProperty = async () => {
      try {
        const data = await fetchPropertyDetail(id as string);
        setProperty(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getProperty();
  }, [id]);

  if (loading) {
    return <div className="text-center text-xl">Loading...</div>;
  }

  if (!property) {
    return <div className="text-center text-2xl">Property Not Found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Cover Image */}
      {property.coverPhoto && (
        <img
          src={property.coverPhoto.url}
          alt={property.title}
          className="w-full h-96 object-cover rounded-2xl shadow-lg"
        />
      )}

      {/* Title & Price */}
      <div className="mt-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold">{property.title}</h1>
        <span className="text-2xl font-semibold text-green-600">
          AED {property.price.toLocaleString()}
        </span>
      </div>

      {/* Location */}
      {property.location && (
        <p className="text-gray-600 mt-2">
          {property.location.map((loc) => loc.name).join(" › ")}
        </p>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6 text-center">
        <div className="p-4 bg-gray-100 rounded-lg">
          <p className="font-bold">{property.rooms || 0}</p>
          <p className="text-sm text-gray-600">Rooms</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <p className="font-bold">{property.baths}</p>
          <p className="text-sm text-gray-600">Baths</p>
        </div>
        <div className="p-4 bg-gray-100 rounded-lg">
          <p className="font-bold">{Math.round(property.area || 0)} sqft</p>
          <p className="text-sm text-gray-600">Area</p>
        </div>
      </div>

      {/* Description */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-2">Description</h2>
        <p className="text-gray-700 whitespace-pre-line">{property.description}</p>
      </div>

      {/* Photos */}
      {property.photos && property.photos.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {property.photos.map((photo) => (
              <img
                key={photo.id}
                src={photo.url}
                alt="property"
                className="w-full h-56 object-cover rounded-lg shadow"
              />
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="mt-8 p-6 border rounded-xl shadow-sm">
        <h2 className="text-xl font-semibold mb-4">Contact Agent</h2>
        {property.agency?.logo && (
          <img
            src={property.agency.logo.url}
            alt={property.agency.name}
            className="h-12 mb-2"
          />
        )}
        <p className="font-semibold">{property.agency?.name}</p>
        <div className="mt-2 text-gray-700">
          {property.phoneNumber?.mobile && <p>📱 {property.phoneNumber.mobile}</p>}
          {property.phoneNumber?.phone && <p>☎ {property.phoneNumber.phone}</p>}
          {property.phoneNumber?.whatsapp && (
            <p>💬 WhatsApp: {property.phoneNumber.whatsapp}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyPage;
