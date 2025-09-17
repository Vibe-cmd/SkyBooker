import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plane } from "lucide-react";
import type { SeatInfo } from "@/lib/types";

interface SeatSelectionProps {
  passengerCount: number;
  onSeatsSelected: (seats: string[]) => void;
  onBack: () => void;
  onContinue: () => void;
}

export default function SeatSelection({ 
  passengerCount, 
  onSeatsSelected, 
  onBack, 
  onContinue 
}: SeatSelectionProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  // Mock seat data
  const seatMap: SeatInfo[] = [
    // Business Class
    { id: "1A", number: "1A", status: "available" },
    { id: "1B", number: "1B", status: "available" },
    { id: "1C", number: "1C", status: "available" },
    { id: "1D", number: "1D", status: "available" },
    
    // Economy Class
    { id: "10A", number: "10A", status: "available" },
    { id: "10B", number: "10B", status: "available" },
    { id: "10C", number: "10C", status: "selected" },
    { id: "10D", number: "10D", status: "selected" },
    { id: "10E", number: "10E", status: "available" },
    { id: "10F", number: "10F", status: "available" },
    
    { id: "11A", number: "11A", status: "occupied" },
    { id: "11B", number: "11B", status: "occupied" },
    { id: "11C", number: "11C", status: "available" },
    { id: "11D", number: "11D", status: "available" },
    { id: "11E", number: "11E", status: "available" },
    { id: "11F", number: "11F", status: "available" },
    
    // Extra Legroom
    { id: "12A", number: "12A", status: "premium", extraLegroom: true },
    { id: "12B", number: "12B", status: "premium", extraLegroom: true },
    { id: "12C", number: "12C", status: "premium", extraLegroom: true },
    { id: "12D", number: "12D", status: "premium", extraLegroom: true },
    { id: "12E", number: "12E", status: "premium", extraLegroom: true },
    { id: "12F", number: "12F", status: "premium", extraLegroom: true },
  ];

  useState(() => {
    // Pre-select seats for demo
    setSelectedSeats(["10C", "10D"]);
    onSeatsSelected(["10C", "10D"]);
  });

  const handleSeatClick = (seatId: string) => {
    const seat = seatMap.find(s => s.id === seatId);
    if (!seat || seat.status === "occupied") return;

    if (selectedSeats.includes(seatId)) {
      const newSeats = selectedSeats.filter(id => id !== seatId);
      setSelectedSeats(newSeats);
      onSeatsSelected(newSeats);
    } else if (selectedSeats.length < passengerCount) {
      const newSeats = [...selectedSeats, seatId];
      setSelectedSeats(newSeats);
      onSeatsSelected(newSeats);
    }
  };

  const getSeatClass = (seat: SeatInfo) => {
    if (selectedSeats.includes(seat.id)) return "seat selected";
    return `seat ${seat.status}`;
  };

  const isRowAvailable = (row: string) => row === "10" || row === "11" || row === "12";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Select Your Seats</CardTitle>
        <div className="flex items-center justify-center space-x-8 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-muted rounded seat" />
            <span>Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-destructive rounded seat" />
            <span>Occupied</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-600 rounded seat" />
            <span>Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-500 rounded seat" />
            <span>Extra Legroom (+$30)</span>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-muted/20 rounded-lg p-8 mb-6">
          <div className="max-w-md mx-auto">
            {/* Cockpit */}
            <div className="text-center mb-4">
              <div className="w-16 h-8 bg-primary rounded-t-full mx-auto flex items-center justify-center">
                <Plane className="text-primary-foreground h-4 w-4" />
              </div>
              <div className="text-xs text-muted-foreground mt-2">Cockpit</div>
            </div>
            
            {/* Business Class */}
            <div className="mb-6">
              <div className="text-center text-sm font-medium mb-3 text-muted-foreground">Business Class</div>
              <div className="space-y-2">
                <div className="flex justify-center space-x-4">
                  <div className="flex space-x-1">
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "1A")!)}
                      onClick={() => handleSeatClick("1A")}
                      data-testid="seat-1A"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "1B")!)}
                      onClick={() => handleSeatClick("1B")}
                      data-testid="seat-1B"
                    />
                  </div>
                  <div className="w-8" />
                  <div className="flex space-x-1">
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "1C")!)}
                      onClick={() => handleSeatClick("1C")}
                      data-testid="seat-1C"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "1D")!)}
                      onClick={() => handleSeatClick("1D")}
                      data-testid="seat-1D"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Economy Class */}
            <div>
              <div className="text-center text-sm font-medium mb-3 text-muted-foreground">Economy Class</div>
              <div className="space-y-2">
                {/* Row 10 */}
                <div className="flex justify-center space-x-4">
                  <div className="flex space-x-1">
                    <span className="text-xs text-muted-foreground w-6 text-center">10</span>
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "10A")!)}
                      onClick={() => handleSeatClick("10A")}
                      data-testid="seat-10A"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "10B")!)}
                      onClick={() => handleSeatClick("10B")}
                      data-testid="seat-10B"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "10C")!)}
                      onClick={() => handleSeatClick("10C")}
                      data-testid="seat-10C"
                    />
                  </div>
                  <div className="w-8" />
                  <div className="flex space-x-1">
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "10D")!)}
                      onClick={() => handleSeatClick("10D")}
                      data-testid="seat-10D"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "10E")!)}
                      onClick={() => handleSeatClick("10E")}
                      data-testid="seat-10E"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "10F")!)}
                      onClick={() => handleSeatClick("10F")}
                      data-testid="seat-10F"
                    />
                  </div>
                </div>
                
                {/* Row 11 */}
                <div className="flex justify-center space-x-4">
                  <div className="flex space-x-1">
                    <span className="text-xs text-muted-foreground w-6 text-center">11</span>
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "11A")!)}
                      onClick={() => handleSeatClick("11A")}
                      disabled
                      data-testid="seat-11A"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "11B")!)}
                      onClick={() => handleSeatClick("11B")}
                      disabled
                      data-testid="seat-11B"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "11C")!)}
                      onClick={() => handleSeatClick("11C")}
                      data-testid="seat-11C"
                    />
                  </div>
                  <div className="w-8" />
                  <div className="flex space-x-1">
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "11D")!)}
                      onClick={() => handleSeatClick("11D")}
                      data-testid="seat-11D"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "11E")!)}
                      onClick={() => handleSeatClick("11E")}
                      data-testid="seat-11E"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "11F")!)}
                      onClick={() => handleSeatClick("11F")}
                      data-testid="seat-11F"
                    />
                  </div>
                </div>
                
                {/* Row 12 (Extra Legroom) */}
                <div className="flex justify-center space-x-4">
                  <div className="flex space-x-1">
                    <span className="text-xs text-muted-foreground w-6 text-center">12</span>
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "12A")!)}
                      onClick={() => handleSeatClick("12A")}
                      data-testid="seat-12A"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "12B")!)}
                      onClick={() => handleSeatClick("12B")}
                      data-testid="seat-12B"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "12C")!)}
                      onClick={() => handleSeatClick("12C")}
                      data-testid="seat-12C"
                    />
                  </div>
                  <div className="w-8" />
                  <div className="flex space-x-1">
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "12D")!)}
                      onClick={() => handleSeatClick("12D")}
                      data-testid="seat-12D"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "12E")!)}
                      onClick={() => handleSeatClick("12E")}
                      data-testid="seat-12E"
                    />
                    <button 
                      className={getSeatClass(seatMap.find(s => s.id === "12F")!)}
                      onClick={() => handleSeatClick("12F")}
                      data-testid="seat-12F"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <Button 
            variant="outline" 
            onClick={onBack}
            data-testid="button-seat-back"
          >
            Back
          </Button>
          <Button 
            onClick={onContinue}
            disabled={selectedSeats.length !== passengerCount}
            data-testid="button-seat-continue"
          >
            Continue to Payment
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
