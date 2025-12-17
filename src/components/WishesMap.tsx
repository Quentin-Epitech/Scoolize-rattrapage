import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'


import icon from 'leaflet/dist/images/marker-icon.png'

import iconShadow from 'leaflet/dist/images/marker-shadow.png'

const DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
})

L.Marker.prototype.options.icon = DefaultIcon

interface SchoolLocation {
    school_name: string
    program_name: string
    city: string
    lat: number
    lng: number
}

interface WishesMapProps {
    schools: SchoolLocation[]
}

function MapBounds({ schools }: { schools: SchoolLocation[] }) {
    const map = useMap()

    useEffect(() => {
        if (schools.length === 0) return

        if (schools.length === 1) {
            map.setView([schools[0].lat, schools[0].lng], 13)
        } else {
            const bounds = L.latLngBounds(
                schools.map(school => [school.lat, school.lng] as [number, number])
            )
            map.fitBounds(bounds, { padding: [50, 50] })
        }
    }, [schools, map])

    return null
}

export default function WishesMap({ schools }: WishesMapProps) {
    if (schools.length === 0) {
        return (
            <div style={{
                height: '400px',
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-secondary)'
            }}>
                Aucune localisation disponible
            </div>
        )
    }

    const centerLat = schools.length > 0 ? schools[0].lat : 46.6034
    const centerLng = schools.length > 0 ? schools[0].lng : 1.8883

    return (
        <div style={{
            height: '400px',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            border: '1px solid var(--border)'
        }}>
            <MapContainer
                center={[centerLat, centerLng]}
                zoom={6}
                style={{ height: '100%', width: '100%' }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapBounds schools={schools} />
                {schools.map((school, index) => (
                    <Marker
                        key={index}
                        position={[school.lat, school.lng]}
                    >
                        <Popup>
                            <div>
                                <strong>{school.school_name}</strong>
                                <br />
                                <small>{school.program_name}</small>
                                <br />
                                <small style={{ color: 'var(--text-secondary)' }}>{school.city}</small>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    )
}

