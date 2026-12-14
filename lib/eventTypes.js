import {
  FaBroom,
  FaLeaf,
  FaHandHoldingHeart,
  FaChalkboardTeacher,
  FaHeartbeat,
  FaBullhorn,
  FaHandsHelping,
} from "react-icons/fa";

export const EVENT_TYPES = [
  { value: "Cleanup", icon: FaBroom },
  { value: "Plantation", icon: FaLeaf },
  { value: "Donation", icon: FaHandHoldingHeart },
  { value: "Education", icon: FaChalkboardTeacher },
  { value: "Health Camp", icon: FaHeartbeat },
  { value: "Awareness", icon: FaBullhorn },
];

export function getTypeIcon(type) {
  return EVENT_TYPES.find((t) => t.value === type)?.icon || FaHandsHelping;
}