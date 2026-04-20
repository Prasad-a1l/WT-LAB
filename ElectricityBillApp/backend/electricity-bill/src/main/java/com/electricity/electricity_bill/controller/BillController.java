package com.electricity.electricity_bill.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.electricity.electricity_bill.model.BillRequest;
import com.electricity.electricity_bill.model.BillResponse;
import com.electricity.electricity_bill.service.BillService;

@RestController
@RequestMapping("/api/bill")
@CrossOrigin
public class BillController {

    @Autowired
    private BillService billService;

    @PostMapping("/calculate")
    public BillResponse calculateBill(@RequestBody BillRequest request) {

        double total = billService.calculateBill(request.getUnits());

        return new BillResponse(total);
    }
}