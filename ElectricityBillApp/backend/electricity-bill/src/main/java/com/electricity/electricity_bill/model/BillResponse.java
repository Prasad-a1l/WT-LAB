package com.electricity.electricity_bill.model;

public class BillResponse {

    private double totalBill;

    public BillResponse(double totalBill) {
        this.totalBill = totalBill;
    }

    public double getTotalBill() {
        return totalBill;
    }

    public void setTotalBill(double totalBill) {
        this.totalBill = totalBill;
    }
}