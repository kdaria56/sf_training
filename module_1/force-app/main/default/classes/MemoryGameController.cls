public without sharing class MemoryGameController {
    
    
    @AuraEnabled
    public static void saveResult(String playerName,Integer durationSeconds,Integer totalMoves){
        
        if(String.isBlank(playerName)){
            throw new AuraHandledException('Player name is required');
        }
        
        if(durationSeconds <= 0){
            throw new AuraHandledException('Duration must be greater than 0');
        }
        
        if(totalMoves <= 0){
            throw new AuraHandledException('Moves must be greater than 0');
        }
        
        try {
            insert new GameResult__c(
                PlayerName__c = playerName,
                DurationSeconds__c = durationSeconds,
                TotalMoves__c = totalMoves
                );
        } catch (Exception e) {
            throw new AuraHandledException(e.getMessage());
        }
    }
    
}