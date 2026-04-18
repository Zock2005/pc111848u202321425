package com.acme.oop.shared.domain.model.valueobjects;

import java.util.Objects;


/**
 * Represents a physical address
 * @param street the street name
 * @param city the city name
 * @param postalCode the postal code
 * @param country the country name
 *
 * @author Open Source Applications Development Team
 *
 */

public record Address(String street, String city, String postalCode, String country) {
        public Address {
            if (street == null || street.isBlank()) {
                throw new IllegalArgumentException("Street cannot be null or blank");
            }
            if (city == null || city.isBlank()) {
                throw new IllegalArgumentException("City cannot be null or blank");
            }
            if (postalCode == null || postalCode.isBlank()) {
                throw new IllegalArgumentException("Postal code cannot be null or blank");
            }
            if (country == null || country.isBlank()) {
                throw new IllegalArgumentException("Country cannot be null or blank");
            }
        }

        /*
        *Returns a string representation of the address in the format "street, city, postalCode, country"
         */

    @Override
    public String toString() {
        return String.format("%s, %s, %s, %s", street, city, postalCode, country);
    }
}
