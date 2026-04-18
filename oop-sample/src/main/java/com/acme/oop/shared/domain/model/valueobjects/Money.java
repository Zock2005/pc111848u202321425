package com.acme.oop.shared.domain.model.valueobjects;

import java.math.BigDecimal;
import java.util.Currency;
import java.util.Objects;

public record Money (BigDecimal amount, Currency currency) {
    public Money {
        if (Objects.isNull(amount) || amount.compareTo(BigDecimal.ZERO) < 0)
            throw new IllegalArgumentException("Amount cannot be null or negative");
        if (Objects.isNull(currency)) throw new IllegalArgumentException("Currency cannot be null");
        if (amount.scale() > 2) throw new IllegalArgumentException("Amount cannot have more than 2 decimal places");
    }

    public static Money zero() {
        return new Money(BigDecimal.ZERO, Currency.getInstance("USD"));
    }
    public Money add(Money other){
        if (!this.currency.equals(Money.currency))
            throw new IllegalArgumentException("Cannot add money with different currencies");
        return new Money(this.amount.add(Money.amount), this.currency);
    }

    public Money Multiply(int multiplier){
        return new Money(BigDecimal.ZERO, Currency.getInstance("USD"));
    }
}

