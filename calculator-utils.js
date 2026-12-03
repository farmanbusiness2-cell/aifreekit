/* Shared, dependency-free calculator helpers used by the page and home modal. */
(function (global) {
    'use strict';

    function parseLocalDate(value) {
        if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate());
        var parts = String(value || '').split('-').map(Number);
        if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) throw new Error('Enter a valid date.');
        var date = new Date(parts[0], parts[1] - 1, parts[2]);
        if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) {
            throw new Error('Enter a valid calendar date.');
        }
        return date;
    }

    function daysInMonth(year, monthIndex) {
        return new Date(year, monthIndex + 1, 0).getDate();
    }

    function addMonthsClamped(date, count) {
        var monthIndex = date.getMonth() + count;
        var targetYear = date.getFullYear() + Math.floor(monthIndex / 12);
        var targetMonth = ((monthIndex % 12) + 12) % 12;
        return new Date(targetYear, targetMonth, Math.min(date.getDate(), daysInMonth(targetYear, targetMonth)));
    }

    function utcDayNumber(date) {
        return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000;
    }

    function calculateAge(birthValue, todayValue) {
        var birth = parseLocalDate(birthValue);
        var today = todayValue ? parseLocalDate(todayValue) : parseLocalDate(new Date());
        if (birth > today) throw new Error('Date of birth cannot be in the future.');

        var years = today.getFullYear() - birth.getFullYear();
        var anniversary = new Date(today.getFullYear(), birth.getMonth(), Math.min(birth.getDate(), daysInMonth(today.getFullYear(), birth.getMonth())));
        if (today < anniversary) years--;
        var reference = new Date(birth.getFullYear() + years, birth.getMonth(), Math.min(birth.getDate(), daysInMonth(birth.getFullYear() + years, birth.getMonth())));
        var months = (today.getFullYear() - reference.getFullYear()) * 12 + today.getMonth() - reference.getMonth();
        var monthDate = addMonthsClamped(reference, months);
        if (monthDate > today) {
            months--;
            monthDate = addMonthsClamped(reference, months);
        }
        var days = utcDayNumber(today) - utcDayNumber(monthDate);
        var totalDays = utcDayNumber(today) - utcDayNumber(birth);
        return { years: years, months: months, days: days, totalDays: totalDays, totalHours: totalDays * 24 };
    }

    function calculateEmi(principal, annualRatePercent, months) {
        var p = Number(principal);
        var annualRate = Number(annualRatePercent);
        var n = Number(months);
        if (!Number.isFinite(p) || p <= 0) throw new Error('Loan amount must be greater than zero.');
        if (!Number.isFinite(annualRate) || annualRate < 0) throw new Error('Interest rate cannot be negative.');
        if (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n)) throw new Error('Loan term must be a whole number of months, at least one.');
        var monthlyRate = annualRate / 1200;
        var emi = monthlyRate === 0 ? p / n : (p * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
        var totalPayment = emi * n;
        if (!Number.isFinite(emi) || !Number.isFinite(totalPayment)) throw new Error('These values are too large to calculate. Please enter a smaller amount or term.');
        return { emi: emi, totalPayment: totalPayment, totalInterest: Math.max(0, totalPayment - p) };
    }

    function formatCurrency(amount, currencyCode) {
        var currency = currencyCode || 'PKR';
        try {
            return new Intl.NumberFormat(undefined, { style: 'currency', currency: currency, maximumFractionDigits: 2 }).format(amount);
        } catch (error) {
            return currency + ' ' + Number(amount).toFixed(2);
        }
    }

    global.AIFreeKitCalculators = {
        calculateAge: calculateAge,
        calculateEmi: calculateEmi,
        formatCurrency: formatCurrency
    };
})(window);
